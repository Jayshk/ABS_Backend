import { Model } from 'mongoose';
import { DoctorDocument } from '../schemas/doctor.schema';
import { PatientDocument } from '../schemas/patient.schema';
export declare class AdminService {
    private doctorModel;
    private patientModel;
    constructor(doctorModel: Model<DoctorDocument>, patientModel: Model<PatientDocument>);
    getPendingDoctors(): Promise<any>;
    approveDoctor(doctorId: string, adminId: string): Promise<any>;
    rejectDoctor(doctorId: string, adminId: string): Promise<any>;
    getAllDoctors(status?: string): Promise<any>;
    getAllPatients(): Promise<any>;
}
