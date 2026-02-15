import { AppointmentStatus } from '../../schemas/appointment.schema';
export declare class BookAppointmentDto {
    doctorId: string;
    date: string;
    slot: string;
    symptoms: string;
    notes?: string;
}
export declare class UpdateAppointmentStatusDto {
    status: AppointmentStatus;
}
