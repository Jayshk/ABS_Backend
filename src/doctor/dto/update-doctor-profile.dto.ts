import {
    IsOptional,
    IsString,
    IsNumber,
    Min,
    IsArray,
    MinLength,
    MaxLength,
    Matches,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class TimeSlotDto {
    @IsOptional()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'Time must be in HH:mm format (e.g., 09:00)',
    })
    start?: string;

    @IsOptional()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'Time must be in HH:mm format (e.g., 17:00)',
    })
    end?: string;
}

export class UpdateDoctorProfileDto {
    @IsOptional()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    firstName?: string;

    @IsOptional()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    lastName?: string;

    @IsOptional()
    @IsString()
    @Matches(/^\+?[1-9]\d{1,14}$/, {
        message: 'Phone number must be a valid international format',
    })
    phone?: string;

    @IsOptional()
    @IsString()
    @MinLength(2)
    specialization?: string;

    @IsOptional()
    @IsString()
    department?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    qualifications?: string[];

    @IsOptional()
    @IsNumber()
    @Min(0, { message: 'Experience must be a positive number' })
    experience?: number;

    @IsOptional()
    @IsNumber()
    @Min(0, { message: 'Consultation fee must be a positive number' })
    consultationFee?: number;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    availableDays?: string[];

    @IsOptional()
    @ValidateNested()
    @Type(() => TimeSlotDto)
    availableTimeSlots?: TimeSlotDto;
}
