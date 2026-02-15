import {
    IsNotEmpty,
    IsString,
    IsDateString,
    IsOptional,
    Matches,
    IsEnum,
} from 'class-validator';
import { AppointmentStatus } from '../../schemas/appointment.schema';

export class BookAppointmentDto {
    @IsNotEmpty()
    @IsString()
    doctorId: string;

    @IsNotEmpty()
    @IsDateString()
    date: string; // ISO Date string (e.g., "2026-02-20")

    @IsNotEmpty()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'Slot must be in HH:mm format (e.g., 09:00)',
    })
    slot: string;

    @IsNotEmpty()
    @IsString()
    symptoms: string;

    @IsOptional()
    @IsString()
    notes?: string;
}

export class UpdateAppointmentStatusDto {
    @IsNotEmpty()
    @IsEnum(AppointmentStatus)
    status: AppointmentStatus;
}
