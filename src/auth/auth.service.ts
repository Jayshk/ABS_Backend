import {
    Injectable,
    ConflictException,
    UnauthorizedException,
    InternalServerErrorException,
    OnModuleInit,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Patient, PatientDocument } from '../schemas/patient.schema';
import { Doctor, DoctorDocument } from '../schemas/doctor.schema';
import { Admin, AdminDocument } from '../schemas/admin.schema';
import { RegisterPatientDto } from './dto/register-patient.dto';
import { RegisterDoctorDto } from './dto/register-doctor.dto';
import { LoginDto } from './dto/login.dto';
import { UserRole } from '../schemas/user.schema';

@Injectable()
export class AuthService implements OnModuleInit {
    constructor(
        @InjectModel(Patient.name) private patientModel: Model<PatientDocument>,
        @InjectModel(Doctor.name) private doctorModel: Model<DoctorDocument>,
        @InjectModel(Admin.name) private adminModel: Model<AdminDocument>,
        private jwtService: JwtService,
    ) { }

    async onModuleInit() {
        await this.seedAdmin();
    }

    private async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(password, salt);
    }

    private async comparePasswords(
        plainPassword: string,
        hashedPassword: string,
    ): Promise<boolean> {
        return bcrypt.compare(plainPassword, hashedPassword);
    }

    private generateToken(userId: string, email: string, role: UserRole) {
        const payload = { sub: userId, email, role };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

    // Seed admin account on application startup
    private async seedAdmin(): Promise<void> {
        try {
            const adminEmail = 'admin@gmail.com';
            const existingAdmin = await this.adminModel.findOne({ email: adminEmail });

            if (!existingAdmin) {
                const hashedPassword = await this.hashPassword('admin@123');
                const admin = new this.adminModel({
                    email: adminEmail,
                    password: hashedPassword,
                    role: UserRole.ADMIN,
                    firstName: 'System',
                    lastName: 'Administrator',
                });

                await admin.save();
                console.log('✅ Admin account seeded successfully');
            }
        } catch (error) {
            console.error('❌ Error seeding admin account:', error.message);
        }
    }

    async registerPatient(
        registerPatientDto: RegisterPatientDto,
    ): Promise<{ message: string; patient: any }> {
        try {
            // Check if email already exists
            const existingPatient = await this.patientModel.findOne({
                email: registerPatientDto.email,
            });

            if (existingPatient) {
                throw new ConflictException('Email already registered');
            }

            // Check in other collections
            const existingDoctor = await this.doctorModel.findOne({
                email: registerPatientDto.email,
            });
            const existingAdmin = await this.adminModel.findOne({
                email: registerPatientDto.email,
            });

            if (existingDoctor || existingAdmin) {
                throw new ConflictException('Email already registered');
            }

            // Hash password
            const hashedPassword = await this.hashPassword(registerPatientDto.password);

            // Create patient
            const patient = new this.patientModel({
                ...registerPatientDto,
                password: hashedPassword,
                role: UserRole.PATIENT,
            });

            await patient.save();

            // Remove password from response
            const patientObject = patient.toObject();
            const { password, ...patientResponse } = patientObject as any;

            return {
                message: 'Patient registered successfully',
                patient: patientResponse,
            };
        } catch (error) {
            if (error instanceof ConflictException) {
                throw error;
            }
            throw new InternalServerErrorException('Error registering patient');
        }
    }

    async registerDoctor(
        registerDoctorDto: RegisterDoctorDto,
    ): Promise<{ message: string; doctor: any }> {
        try {
            // Check if email already exists
            const existingDoctor = await this.doctorModel.findOne({
                email: registerDoctorDto.email,
            });

            if (existingDoctor) {
                throw new ConflictException('Email already registered');
            }

            // Check in other collections
            const existingPatient = await this.patientModel.findOne({
                email: registerDoctorDto.email,
            });
            const existingAdmin = await this.adminModel.findOne({
                email: registerDoctorDto.email,
            });

            if (existingPatient || existingAdmin) {
                throw new ConflictException('Email already registered');
            }

            // Check if license number already exists
            const existingLicense = await this.doctorModel.findOne({
                licenseNumber: registerDoctorDto.licenseNumber,
            });

            if (existingLicense) {
                throw new ConflictException('License number already registered');
            }

            // Hash password
            const hashedPassword = await this.hashPassword(registerDoctorDto.password);

            // Create doctor
            const doctor = new this.doctorModel({
                ...registerDoctorDto,
                password: hashedPassword,
                role: UserRole.DOCTOR,
                approvalStatus: 'pending', // Default to pending approval
            });

            await doctor.save();

            // Remove password from response
            const doctorObject = doctor.toObject();
            const { password, ...doctorResponse } = doctorObject as any;

            return {
                message: 'Doctor registered successfully. Your account is pending admin approval.',
                doctor: doctorResponse,
            };
        } catch (error) {
            if (error instanceof ConflictException) {
                throw error;
            }
            throw new InternalServerErrorException('Error registering doctor');
        }
    }

    async login(loginDto: LoginDto): Promise<any> {
        try {
            const { email, password } = loginDto;

            // Search for user across all three collections
            let user: any = null;
            let role: UserRole | null = null;

            // Check in Patient collection
            user = await this.patientModel.findOne({ email });
            if (user) {
                role = UserRole.PATIENT;
            }

            // Check in Doctor collection
            if (!user) {
                user = await this.doctorModel.findOne({ email });
                if (user) {
                    role = UserRole.DOCTOR;
                }
            }

            // Check in Admin collection
            if (!user) {
                user = await this.adminModel.findOne({ email });
                if (user) {
                    role = UserRole.ADMIN;
                }
            }

            // If user not found in any collection
            if (!user) {
                throw new UnauthorizedException('Invalid credentials');
            }

            // Check if user is active
            if (!user.isActive) {
                throw new UnauthorizedException('Account is deactivated');
            }

            // Check doctor approval status
            if (role === UserRole.DOCTOR) {
                if (user.approvalStatus === 'pending') {
                    throw new UnauthorizedException('Your account is pending admin approval');
                } else if (user.approvalStatus === 'rejected') {
                    throw new UnauthorizedException('Your account registration has been rejected');
                } else if (user.approvalStatus !== 'approved') {
                    throw new UnauthorizedException('Your account is not approved for login');
                }
            }

            // Verify password
            const isPasswordValid = await this.comparePasswords(password, user.password);
            if (!isPasswordValid) {
                throw new UnauthorizedException('Invalid credentials');
            }

            // Generate JWT token (role is guaranteed to be set at this point)
            const token = this.generateToken(user._id.toString(), user.email, role!);

            // Prepare user data (remove password)
            const userObject = user.toObject();
            const { password: userPassword, ...userResponse } = userObject as any;

            return {
                message: 'Login successful',
                user: userResponse,
                ...token,
            };
        } catch (error) {
            if (error instanceof UnauthorizedException) {
                throw error;
            }
            throw new InternalServerErrorException('Error during login');
        }
    }
}
