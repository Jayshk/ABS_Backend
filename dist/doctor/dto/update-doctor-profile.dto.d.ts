declare class TimeSlotDto {
    start?: string;
    end?: string;
}
export declare class UpdateDoctorProfileDto {
    firstName?: string;
    lastName?: string;
    phone?: string;
    specialization?: string;
    department?: string;
    qualifications?: string[];
    experience?: number;
    consultationFee?: number;
    availableDays?: string[];
    availableTimeSlots?: TimeSlotDto;
}
export {};
