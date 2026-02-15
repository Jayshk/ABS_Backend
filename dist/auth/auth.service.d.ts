import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { PatientDocument } from '../schemas/patient.schema';
import { DoctorDocument } from '../schemas/doctor.schema';
import { AdminDocument } from '../schemas/admin.schema';
import { RegisterPatientDto } from './dto/register-patient.dto';
import { RegisterDoctorDto } from './dto/register-doctor.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService implements OnModuleInit {
    private patientModel;
    private doctorModel;
    private adminModel;
    private jwtService;
    constructor(patientModel: Model<PatientDocument>, doctorModel: Model<DoctorDocument>, adminModel: Model<AdminDocument>, jwtService: JwtService);
    onModuleInit(): Promise<void>;
    private hashPassword;
    private comparePasswords;
    private generateToken;
    private seedAdmin;
    registerPatient(registerPatientDto: RegisterPatientDto): Promise<{
        message: string;
        patient: any;
    }>;
    registerDoctor(registerDoctorDto: RegisterDoctorDto): Promise<{
        message: string;
        doctor: any;
    }>;
    login(loginDto: LoginDto): Promise<any>;
}
