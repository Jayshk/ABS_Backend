import { DoctorService } from './doctor.service';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
export declare class DoctorController {
    private doctorService;
    constructor(doctorService: DoctorService);
    searchDoctors(query: string): Promise<any>;
    getProfile(req: any): Promise<any>;
    updateProfile(req: any, updateData: UpdateDoctorProfileDto): Promise<any>;
}
