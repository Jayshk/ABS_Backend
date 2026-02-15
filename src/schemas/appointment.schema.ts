import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from './user.schema';

export type AppointmentDocument = Appointment & Document;

export enum AppointmentStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Appointment {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Patient', required: true })
    patientId: string;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Doctor', required: true })
    doctorId: string;

    @Prop({ required: true })
    date: Date;

    @Prop({ required: true })
    slot: string; // Format: "HH:mm"

    @Prop({
        type: String,
        enum: AppointmentStatus,
        default: AppointmentStatus.CONFIRMED,
    })
    status: AppointmentStatus;

    @Prop({ required: true })
    symptoms: string;

    @Prop()
    notes?: string;
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment);

// Create compound index to prevent double booking
AppointmentSchema.index({ doctorId: 1, date: 1, slot: 1 }, { unique: true });
