import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { User, UserRole } from './user.schema';

export type AdminDocument = Admin & Document;

@Schema({ timestamps: true })
export class Admin extends User {
    @Prop({ default: 'System', trim: true })
    firstName: string;

    @Prop({ default: 'Administrator', trim: true })
    lastName: string;

    @Prop()
    phone?: string;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
