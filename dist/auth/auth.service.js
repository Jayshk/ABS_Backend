"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const patient_schema_1 = require("../schemas/patient.schema");
const doctor_schema_1 = require("../schemas/doctor.schema");
const admin_schema_1 = require("../schemas/admin.schema");
const user_schema_1 = require("../schemas/user.schema");
let AuthService = class AuthService {
    patientModel;
    doctorModel;
    adminModel;
    jwtService;
    constructor(patientModel, doctorModel, adminModel, jwtService) {
        this.patientModel = patientModel;
        this.doctorModel = doctorModel;
        this.adminModel = adminModel;
        this.jwtService = jwtService;
    }
    async onModuleInit() {
        await this.seedAdmin();
    }
    async hashPassword(password) {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(password, salt);
    }
    async comparePasswords(plainPassword, hashedPassword) {
        return bcrypt.compare(plainPassword, hashedPassword);
    }
    generateToken(userId, email, role) {
        const payload = { sub: userId, email, role };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
    async seedAdmin() {
        try {
            const adminEmail = 'admin@gmail.com';
            const existingAdmin = await this.adminModel.findOne({ email: adminEmail });
            if (!existingAdmin) {
                const hashedPassword = await this.hashPassword('admin@123');
                const admin = new this.adminModel({
                    email: adminEmail,
                    password: hashedPassword,
                    role: user_schema_1.UserRole.ADMIN,
                    firstName: 'System',
                    lastName: 'Administrator',
                });
                await admin.save();
                console.log('✅ Admin account seeded successfully');
            }
        }
        catch (error) {
            console.error('❌ Error seeding admin account:', error.message);
        }
    }
    async registerPatient(registerPatientDto) {
        try {
            const existingPatient = await this.patientModel.findOne({
                email: registerPatientDto.email,
            });
            if (existingPatient) {
                throw new common_1.ConflictException('Email already registered');
            }
            const existingDoctor = await this.doctorModel.findOne({
                email: registerPatientDto.email,
            });
            const existingAdmin = await this.adminModel.findOne({
                email: registerPatientDto.email,
            });
            if (existingDoctor || existingAdmin) {
                throw new common_1.ConflictException('Email already registered');
            }
            const hashedPassword = await this.hashPassword(registerPatientDto.password);
            const patient = new this.patientModel({
                ...registerPatientDto,
                password: hashedPassword,
                role: user_schema_1.UserRole.PATIENT,
            });
            await patient.save();
            const patientObject = patient.toObject();
            const { password, ...patientResponse } = patientObject;
            return {
                message: 'Patient registered successfully',
                patient: patientResponse,
            };
        }
        catch (error) {
            if (error instanceof common_1.ConflictException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Error registering patient');
        }
    }
    async registerDoctor(registerDoctorDto) {
        try {
            const existingDoctor = await this.doctorModel.findOne({
                email: registerDoctorDto.email,
            });
            if (existingDoctor) {
                throw new common_1.ConflictException('Email already registered');
            }
            const existingPatient = await this.patientModel.findOne({
                email: registerDoctorDto.email,
            });
            const existingAdmin = await this.adminModel.findOne({
                email: registerDoctorDto.email,
            });
            if (existingPatient || existingAdmin) {
                throw new common_1.ConflictException('Email already registered');
            }
            const existingLicense = await this.doctorModel.findOne({
                licenseNumber: registerDoctorDto.licenseNumber,
            });
            if (existingLicense) {
                throw new common_1.ConflictException('License number already registered');
            }
            const hashedPassword = await this.hashPassword(registerDoctorDto.password);
            const doctor = new this.doctorModel({
                ...registerDoctorDto,
                password: hashedPassword,
                role: user_schema_1.UserRole.DOCTOR,
                approvalStatus: 'pending',
            });
            await doctor.save();
            const doctorObject = doctor.toObject();
            const { password, ...doctorResponse } = doctorObject;
            return {
                message: 'Doctor registered successfully. Your account is pending admin approval.',
                doctor: doctorResponse,
            };
        }
        catch (error) {
            if (error instanceof common_1.ConflictException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Error registering doctor');
        }
    }
    async login(loginDto) {
        try {
            const { email, password } = loginDto;
            let user = null;
            let role = null;
            user = await this.patientModel.findOne({ email });
            if (user) {
                role = user_schema_1.UserRole.PATIENT;
            }
            if (!user) {
                user = await this.doctorModel.findOne({ email });
                if (user) {
                    role = user_schema_1.UserRole.DOCTOR;
                }
            }
            if (!user) {
                user = await this.adminModel.findOne({ email });
                if (user) {
                    role = user_schema_1.UserRole.ADMIN;
                }
            }
            if (!user) {
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            if (!user.isActive) {
                throw new common_1.UnauthorizedException('Account is deactivated');
            }
            if (role === user_schema_1.UserRole.DOCTOR) {
                if (user.approvalStatus === 'pending') {
                    throw new common_1.UnauthorizedException('Your account is pending admin approval');
                }
                else if (user.approvalStatus === 'rejected') {
                    throw new common_1.UnauthorizedException('Your account registration has been rejected');
                }
                else if (user.approvalStatus !== 'approved') {
                    throw new common_1.UnauthorizedException('Your account is not approved for login');
                }
            }
            const isPasswordValid = await this.comparePasswords(password, user.password);
            if (!isPasswordValid) {
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            const token = this.generateToken(user._id.toString(), user.email, role);
            const userObject = user.toObject();
            const { password: userPassword, ...userResponse } = userObject;
            return {
                message: 'Login successful',
                user: userResponse,
                ...token,
            };
        }
        catch (error) {
            if (error instanceof common_1.UnauthorizedException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Error during login');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(patient_schema_1.Patient.name)),
    __param(1, (0, mongoose_1.InjectModel)(doctor_schema_1.Doctor.name)),
    __param(2, (0, mongoose_1.InjectModel)(admin_schema_1.Admin.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map