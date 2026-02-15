import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Doctor, DoctorDocument } from '../schemas/doctor.schema';
import { Patient, PatientDocument } from '../schemas/patient.schema';

@Injectable()
export class AdminService {
    constructor(
        @InjectModel(Doctor.name) private doctorModel: Model<DoctorDocument>,
        @InjectModel(Patient.name) private patientModel: Model<PatientDocument>,
    ) { }

    async getPendingDoctors(): Promise<any> {
        const doctors = await this.doctorModel
            .find({ approvalStatus: 'pending' })
            .select('-password')
            .sort({ createdAt: -1 });

        return {
            count: doctors.length,
            doctors,
        };
    }

    async approveDoctor(doctorId: string, adminId: string): Promise<any> {
        const doctor = await this.doctorModel.findById(doctorId);

        if (!doctor) {
            throw new NotFoundException('Doctor not found');
        }

        if (doctor.approvalStatus === 'approved') {
            throw new BadRequestException('Doctor is already approved');
        }

        doctor.approvalStatus = 'approved';
        doctor.approvedBy = adminId;
        doctor.approvalDate = new Date();

        await doctor.save();

        const doctorObject = doctor.toObject();
        const { password, ...doctorResponse } = doctorObject as any;

        return {
            message: 'Doctor approved successfully',
            doctor: doctorResponse,
        };
    }

    async rejectDoctor(doctorId: string, adminId: string): Promise<any> {
        const doctor = await this.doctorModel.findById(doctorId);

        if (!doctor) {
            throw new NotFoundException('Doctor not found');
        }

        if (doctor.approvalStatus === 'rejected') {
            throw new BadRequestException('Doctor is already rejected');
        }

        doctor.approvalStatus = 'rejected';
        doctor.approvedBy = adminId;
        doctor.approvalDate = new Date();

        await doctor.save();

        const doctorObject = doctor.toObject();
        const { password, ...doctorResponse } = doctorObject as any;

        return {
            message: 'Doctor rejected successfully',
            doctor: doctorResponse,
        };
    }

    async getAllDoctors(status?: string): Promise<any> {
        const query: any = {};

        if (status && ['pending', 'approved', 'rejected'].includes(status)) {
            query.approvalStatus = status;
        }

        const doctors = await this.doctorModel
            .find(query)
            .select('-password')
            .sort({ createdAt: -1 });

        return {
            count: doctors.length,
            doctors,
        };
    }

    async getAllPatients(): Promise<any> {
        const patients = await this.patientModel
            .find()
            .select('-password')
            .sort({ createdAt: -1 });

        return {
            count: patients.length,
            patients,
        };
    }
}
