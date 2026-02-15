import { Model } from 'mongoose';
import { DoctorDocument } from '../schemas/doctor.schema';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
export declare class DoctorService {
    private doctorModel;
    constructor(doctorModel: Model<DoctorDocument>);
    getProfile(doctorId: string): Promise<any>;
    updateProfile(doctorId: string, updateData: UpdateDoctorProfileDto): Promise<any>;
    searchDoctors(query: string): Promise<any>;
}
