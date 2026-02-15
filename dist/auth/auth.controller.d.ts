import { AuthService } from './auth.service';
import { RegisterPatientDto } from './dto/register-patient.dto';
import { RegisterDoctorDto } from './dto/register-doctor.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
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
