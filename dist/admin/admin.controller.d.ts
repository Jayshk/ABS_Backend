import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getPendingDoctors(): Promise<any>;
    approveDoctor(id: string, req: any): Promise<any>;
    rejectDoctor(id: string, req: any): Promise<any>;
    getAllDoctors(status?: string): Promise<any>;
    getAllPatients(): Promise<any>;
}
