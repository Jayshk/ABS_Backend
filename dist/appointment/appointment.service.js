"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const appointment_schema_1 = require("../schemas/appointment.schema");
const doctor_schema_1 = require("../schemas/doctor.schema");
const patient_schema_1 = require("../schemas/patient.schema");
const user_schema_1 = require("../schemas/user.schema");
let AppointmentService = class AppointmentService {
    appointmentModel;
    doctorModel;
    patientModel;
    constructor(appointmentModel, doctorModel, patientModel) {
        this.appointmentModel = appointmentModel;
        this.doctorModel = doctorModel;
        this.patientModel = patientModel;
    }
    async bookAppointment(patientId, dto) {
        const doctor = await this.doctorModel.findById(dto.doctorId);
        if (!doctor) {
            throw new common_1.NotFoundException('Doctor not found');
        }
        if (doctor.approvalStatus !== 'approved') {
            throw new common_1.BadRequestException('Doctor is not available for booking');
        }
        const appointmentDate = new Date(dto.date);
        const existingAppointment = await this.appointmentModel.findOne({
            doctorId: dto.doctorId,
            date: appointmentDate,
            slot: dto.slot,
            status: { $ne: appointment_schema_1.AppointmentStatus.CANCELLED },
        });
        if (existingAppointment) {
            throw new common_1.ConflictException('Slot is already booked');
        }
        const appointment = new this.appointmentModel({
            patientId,
            doctorId: dto.doctorId,
            date: appointmentDate,
            slot: dto.slot,
            symptoms: dto.symptoms,
            notes: dto.notes,
            status: appointment_schema_1.AppointmentStatus.CONFIRMED,
        });
        await appointment.save();
        return {
            message: 'Appointment booked successfully',
            appointment,
        };
    }
    async getPatientAppointments(patientId) {
        const appointments = await this.appointmentModel
            .find({ patientId })
            .populate('doctorId', 'firstName lastName specialization')
            .sort({ date: -1, slot: -1 });
        return appointments;
    }
    async getDoctorAppointments(doctorId, date) {
        const query = { doctorId };
        if (date) {
            query.date = new Date(date);
        }
        const appointments = await this.appointmentModel
            .find(query)
            .populate('patientId', 'firstName lastName phone gender')
            .sort({ date: 1, slot: 1 });
        return appointments;
    }
    async cancelAppointment(appointmentId, userId, role) {
        const appointment = await this.appointmentModel.findById(appointmentId);
        if (!appointment) {
            throw new common_1.NotFoundException('Appointment not found');
        }
        if (role === user_schema_1.UserRole.PATIENT &&
            appointment.patientId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only cancel your own appointments');
        }
        if (role === user_schema_1.UserRole.DOCTOR &&
            appointment.doctorId.toString() !== userId) {
            throw new common_1.ForbiddenException('You can only cancel appointments assigned to you');
        }
        if (appointment.status === appointment_schema_1.AppointmentStatus.COMPLETED) {
            throw new common_1.BadRequestException('Cannot cancel a completed appointment');
        }
        appointment.status = appointment_schema_1.AppointmentStatus.CANCELLED;
        await appointment.save();
        return {
            message: 'Appointment cancelled successfully',
            appointment,
        };
    }
    async completeAppointment(appointmentId, doctorId) {
        const appointment = await this.appointmentModel.findById(appointmentId);
        if (!appointment) {
            throw new common_1.NotFoundException('Appointment not found');
        }
        if (appointment.doctorId.toString() !== doctorId) {
            throw new common_1.ForbiddenException('You can only complete your own appointments');
        }
        if (appointment.status === appointment_schema_1.AppointmentStatus.CANCELLED) {
            throw new common_1.BadRequestException('Cannot complete a cancelled appointment');
        }
        appointment.status = appointment_schema_1.AppointmentStatus.COMPLETED;
        await appointment.save();
        return {
            message: 'Appointment marked as completed',
            appointment,
        };
    }
};
exports.AppointmentService = AppointmentService;
exports.AppointmentService = AppointmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(appointment_schema_1.Appointment.name)),
    __param(1, (0, mongoose_1.InjectModel)(doctor_schema_1.Doctor.name)),
    __param(2, (0, mongoose_1.InjectModel)(patient_schema_1.Patient.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], AppointmentService);
//# sourceMappingURL=appointment.service.js.map