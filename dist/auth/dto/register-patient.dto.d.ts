import { Gender } from '../../schemas/patient.schema';
declare class AddressDto {
    street: string;
    city: string;
    state: string;
    zipCode: string;
}
declare class EmergencyContactDto {
    name: string;
    phone: string;
    relation: string;
}
declare class MedicalHistoryDto {
    allergies?: string[];
    chronicConditions?: string[];
    currentMedications?: string[];
}
export declare class RegisterPatientDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: Gender;
    phone: string;
    address: AddressDto;
    bloodGroup?: string;
    emergencyContact?: EmergencyContactDto;
    medicalHistory?: MedicalHistoryDto;
}
export {};
