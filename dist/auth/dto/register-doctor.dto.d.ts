declare class TimeSlotDto {
    start: string;
    end: string;
}
export declare class RegisterDoctorDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    specialization: string;
    licenseNumber: string;
    phone: string;
    qualifications: string[];
    experience: number;
    consultationFee: number;
    availableDays?: string[];
    availableTimeSlots?: TimeSlotDto;
    department?: string;
}
export {};
