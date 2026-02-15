import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { User, UserRole } from './user.schema';

export type PatientDocument = Patient & Document;

export enum Gender {
    MALE = 'male',
    FEMALE = 'female',
    OTHER = 'other',
}

@Schema({ _id: false })
export class Address {
    @Prop({ required: true })
    street: string;

    @Prop({ required: true })
    city: string;

    @Prop({ required: true })
    state: string;

    @Prop({ required: true })
    zipCode: string;
}

@Schema({ _id: false })
export class EmergencyContact {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    phone: string;

    @Prop({ required: true })
    relation: string;
}

@Schema({ _id: false })
export class MedicalHistory {
    @Prop({ type: [String], default: [] })
    allergies: string[];

    @Prop({ type: [String], default: [] })
    chronicConditions: string[];

    @Prop({ type: [String], default: [] })
    currentMedications: string[];
}

@Schema({ timestamps: true })
export class Patient extends User {
    @Prop({ required: true, trim: true })
    firstName: string;

    @Prop({ required: true, trim: true })
    lastName: string;

    @Prop({ required: true })
    dateOfBirth: Date;

    @Prop({ required: true, enum: Gender })
    gender: Gender;

    @Prop({ required: true })
    phone: string;

    @Prop({ type: Address, required: true })
    address: Address;

    @Prop()
    bloodGroup?: string;

    @Prop({ type: EmergencyContact })
    emergencyContact?: EmergencyContact;

    @Prop({ type: MedicalHistory, default: {} })
    medicalHistory: MedicalHistory;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
