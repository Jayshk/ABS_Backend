import { Model } from 'mongoose';
import { AppointmentDocument } from '../schemas/appointment.schema';
import { DoctorDocument } from '../schemas/doctor.schema';
import { PatientDocument } from '../schemas/patient.schema';
import { BookAppointmentDto } from './dto/appointment.dto';
import { UserRole } from '../schemas/user.schema';
export declare class AppointmentService {
    private appointmentModel;
    private doctorModel;
    private patientModel;
    constructor(appointmentModel: Model<AppointmentDocument>, doctorModel: Model<DoctorDocument>, patientModel: Model<PatientDocument>);
    bookAppointment(patientId: string, dto: BookAppointmentDto): Promise<any>;
    getPatientAppointments(patientId: string): Promise<any>;
    getDoctorAppointments(doctorId: string, date?: string): Promise<any>;
    cancelAppointment(appointmentId: string, userId: string, role: UserRole): Promise<any>;
    completeAppointment(appointmentId: string, doctorId: string): Promise<any>;
}
