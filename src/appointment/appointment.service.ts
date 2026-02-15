import {
    Injectable,
    NotFoundException,
    BadRequestException,
    ConflictException,
    ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
    Appointment,
    AppointmentDocument,
    AppointmentStatus,
} from '../schemas/appointment.schema';
import { Doctor, DoctorDocument } from '../schemas/doctor.schema';
import { Patient, PatientDocument } from '../schemas/patient.schema';
import { BookAppointmentDto } from './dto/appointment.dto';
import { UserRole } from '../schemas/user.schema';

@Injectable()
export class AppointmentService {
    constructor(
        @InjectModel(Appointment.name)
        private appointmentModel: Model<AppointmentDocument>,
        @InjectModel(Doctor.name) private doctorModel: Model<DoctorDocument>,
        @InjectModel(Patient.name) private patientModel: Model<PatientDocument>,
    ) { }

    async bookAppointment(
        patientId: string,
        dto: BookAppointmentDto,
    ): Promise<any> {
        // 1. Validate Doctor
        const doctor = await this.doctorModel.findById(dto.doctorId);
        if (!doctor) {
            throw new NotFoundException('Doctor not found');
        }
        if (doctor.approvalStatus !== 'approved') {
            throw new BadRequestException('Doctor is not available for booking');
        }

        // 2. Validate Slot Availability (Basic check against working hours)
        // Ideally, check against doctor.availableTimeSlots and availableDays
        // For now, we'll assume the frontend sends a valid slot within working hours
        // OR we can implement simple check if needed.

        // 3. Check for Double Booking
        const appointmentDate = new Date(dto.date);
        const existingAppointment = await this.appointmentModel.findOne({
            doctorId: dto.doctorId,
            date: appointmentDate,
            slot: dto.slot,
            status: { $ne: AppointmentStatus.CANCELLED }, // Ignore cancelled appointments
        });

        if (existingAppointment) {
            throw new ConflictException('Slot is already booked');
        }

        // 4. Create Appointment
        const appointment = new this.appointmentModel({
            patientId,
            doctorId: dto.doctorId,
            date: appointmentDate,
            slot: dto.slot,
            symptoms: dto.symptoms,
            notes: dto.notes,
            status: AppointmentStatus.CONFIRMED,
        });

        await appointment.save();

        return {
            message: 'Appointment booked successfully',
            appointment,
        };
    }

    async getPatientAppointments(patientId: string): Promise<any> {
        const appointments = await this.appointmentModel
            .find({ patientId })
            .populate('doctorId', 'firstName lastName specialization')
            .sort({ date: -1, slot: -1 });

        return appointments;
    }

    async getDoctorAppointments(doctorId: string, date?: string): Promise<any> {
        const query: any = { doctorId };
        if (date) {
            query.date = new Date(date);
        }

        const appointments = await this.appointmentModel
            .find(query)
            .populate('patientId', 'firstName lastName phone gender')
            .sort({ date: 1, slot: 1 });

        return appointments;
    }

    async cancelAppointment(
        appointmentId: string,
        userId: string,
        role: UserRole,
    ): Promise<any> {
        const appointment = await this.appointmentModel.findById(appointmentId);
        if (!appointment) {
            throw new NotFoundException('Appointment not found');
        }

        // Authorization check
        if (
            role === UserRole.PATIENT &&
            appointment.patientId.toString() !== userId
        ) {
            throw new ForbiddenException('You can only cancel your own appointments');
        }
        if (
            role === UserRole.DOCTOR &&
            appointment.doctorId.toString() !== userId
        ) {
            throw new ForbiddenException('You can only cancel appointments assigned to you');
        }

        if (appointment.status === AppointmentStatus.COMPLETED) {
            throw new BadRequestException('Cannot cancel a completed appointment');
        }

        appointment.status = AppointmentStatus.CANCELLED;
        await appointment.save();

        return {
            message: 'Appointment cancelled successfully',
            appointment,
        };
    }

    async completeAppointment(
        appointmentId: string,
        doctorId: string,
    ): Promise<any> {
        const appointment = await this.appointmentModel.findById(appointmentId);
        if (!appointment) {
            throw new NotFoundException('Appointment not found');
        }

        if (appointment.doctorId.toString() !== doctorId) {
            throw new ForbiddenException('You can only complete your own appointments');
        }

        if (appointment.status === AppointmentStatus.CANCELLED) {
            throw new BadRequestException('Cannot complete a cancelled appointment');
        }

        appointment.status = AppointmentStatus.COMPLETED;
        await appointment.save();

        return {
            message: 'Appointment marked as completed',
            appointment,
        };
    }
}
