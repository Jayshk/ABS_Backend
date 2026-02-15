import { AppointmentService } from './appointment.service';
import { BookAppointmentDto } from './dto/appointment.dto';
export declare class AppointmentController {
    private appointmentService;
    constructor(appointmentService: AppointmentService);
    bookAppointment(req: any, dto: BookAppointmentDto): Promise<any>;
    getMyAppointments(req: any): Promise<any>;
    getMySchedule(req: any, date?: string): Promise<any>;
    cancelAppointment(id: string, req: any): Promise<any>;
    completeAppointment(id: string, req: any): Promise<any>;
}
