import {
    IsEmail,
    IsString,
    MinLength,
    MaxLength,
    Matches,
    IsNotEmpty,
    IsNumber,
    Min,
    IsArray,
    ArrayMinSize,
    IsOptional,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class TimeSlotDto {
    @IsNotEmpty()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'Time must be in HH:mm format (e.g., 09:00)',
    })
    start: string;

    @IsNotEmpty()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'Time must be in HH:mm format (e.g., 17:00)',
    })
    end: string;
}

export class RegisterDoctorDto {
    @IsEmail({}, { message: 'Please provide a valid email address' })
    @IsNotEmpty()
    email: string;

    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @MaxLength(32, { message: 'Password must not exceed 32 characters' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
        message:
            'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    })
    password: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    firstName: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    lastName: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    specialization: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(5)
    licenseNumber: string;

    @IsNotEmpty()
    @IsString()
    @Matches(/^\+?[1-9]\d{1,14}$/, {
        message: 'Phone number must be a valid international format',
    })
    phone: string;

    @IsArray()
    @ArrayMinSize(1, { message: 'At least one qualification is required' })
    @IsString({ each: true })
    qualifications: string[];

    @IsNotEmpty()
    @IsNumber()
    @Min(0, { message: 'Experience must be a positive number' })
    experience: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0, { message: 'Consultation fee must be a positive number' })
    consultationFee: number;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    availableDays?: string[];

    @IsOptional()
    @ValidateNested()
    @Type(() => TimeSlotDto)
    availableTimeSlots?: TimeSlotDto;

    @IsOptional()
    @IsString()
    department?: string;
}
