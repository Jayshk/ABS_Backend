import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppointmentController } from './appointment.controller';
import { AppointmentService } from './appointment.service';
import { Appointment, AppointmentSchema } from '../schemas/appointment.schema';
import { Doctor, DoctorSchema } from '../schemas/doctor.schema';
import { Patient, PatientSchema } from '../schemas/patient.schema';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Appointment.name, schema: AppointmentSchema },
            { name: Doctor.name, schema: DoctorSchema },
            { name: Patient.name, schema: PatientSchema },
        ]),
        AuthModule,
    ],
    controllers: [AppointmentController],
    providers: [AppointmentService],
})
export class AppointmentModule { }
