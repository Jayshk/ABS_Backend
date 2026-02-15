import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { User, UserRole } from './user.schema';

export type DoctorDocument = Doctor & Document;

@Schema({ _id: false })
export class TimeSlot {
    @Prop({ required: true })
    start: string; // Format: "HH:mm" (e.g., "09:00")

    @Prop({ required: true })
    end: string; // Format: "HH:mm" (e.g., "17:00")
}

@Schema({ timestamps: true })
export class Doctor extends User {
    @Prop({ required: true, trim: true })
    firstName: string;

    @Prop({ required: true, trim: true })
    lastName: string;

    @Prop({ required: true, trim: true })
    specialization: string;

    @Prop({ required: true, unique: true, trim: true })
    licenseNumber: string;

    @Prop({ required: true })
    phone: string;

    @Prop({ type: [String], required: true })
    qualifications: string[];

    @Prop({ required: true, min: 0 })
    experience: number; // Years of experience

    @Prop({ required: true, min: 0 })
    consultationFee: number;

    @Prop({ type: [String], default: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] })
    availableDays: string[];

    @Prop({ type: TimeSlot, default: { start: '09:00', end: '17:00' } })
    availableTimeSlots: TimeSlot;

    @Prop({
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    })
    approvalStatus: string;

    @Prop({ type: String })
    approvedBy?: string; // Admin ID who approved/rejected

    @Prop({ type: Date })
    approvalDate?: Date;

    @Prop({ trim: true })
    department?: string;
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);

// Create unique index for license number
DoctorSchema.index({ licenseNumber: 1 }, { unique: true });
