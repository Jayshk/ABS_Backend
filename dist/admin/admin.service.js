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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const doctor_schema_1 = require("../schemas/doctor.schema");
const patient_schema_1 = require("../schemas/patient.schema");
let AdminService = class AdminService {
    doctorModel;
    patientModel;
    constructor(doctorModel, patientModel) {
        this.doctorModel = doctorModel;
        this.patientModel = patientModel;
    }
    async getPendingDoctors() {
        const doctors = await this.doctorModel
            .find({ approvalStatus: 'pending' })
            .select('-password')
            .sort({ createdAt: -1 });
        return {
            count: doctors.length,
            doctors,
        };
    }
    async approveDoctor(doctorId, adminId) {
        const doctor = await this.doctorModel.findById(doctorId);
        if (!doctor) {
            throw new common_1.NotFoundException('Doctor not found');
        }
        if (doctor.approvalStatus === 'approved') {
            throw new common_1.BadRequestException('Doctor is already approved');
        }
        doctor.approvalStatus = 'approved';
        doctor.approvedBy = adminId;
        doctor.approvalDate = new Date();
        await doctor.save();
        const doctorObject = doctor.toObject();
        const { password, ...doctorResponse } = doctorObject;
        return {
            message: 'Doctor approved successfully',
            doctor: doctorResponse,
        };
    }
    async rejectDoctor(doctorId, adminId) {
        const doctor = await this.doctorModel.findById(doctorId);
        if (!doctor) {
            throw new common_1.NotFoundException('Doctor not found');
        }
        if (doctor.approvalStatus === 'rejected') {
            throw new common_1.BadRequestException('Doctor is already rejected');
        }
        doctor.approvalStatus = 'rejected';
        doctor.approvedBy = adminId;
        doctor.approvalDate = new Date();
        await doctor.save();
        const doctorObject = doctor.toObject();
        const { password, ...doctorResponse } = doctorObject;
        return {
            message: 'Doctor rejected successfully',
            doctor: doctorResponse,
        };
    }
    async getAllDoctors(status) {
        const query = {};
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
    async getAllPatients() {
        const patients = await this.patientModel
            .find()
            .select('-password')
            .sort({ createdAt: -1 });
        return {
            count: patients.length,
            patients,
        };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(doctor_schema_1.Doctor.name)),
    __param(1, (0, mongoose_1.InjectModel)(patient_schema_1.Patient.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], AdminService);
//# sourceMappingURL=admin.service.js.map