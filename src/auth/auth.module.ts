import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { Patient, PatientSchema } from '../schemas/patient.schema';
import { Doctor, DoctorSchema } from '../schemas/doctor.schema';
import { Admin, AdminSchema } from '../schemas/admin.schema';

@Module({
    imports: [
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => {
                const secret = configService.get<string>('JWT_SECRET') || 'fallback-secret-key';
                const expiresIn = configService.get<string>('JWT_EXPIRATION') || '7d';
                return {
                    secret,
                    signOptions: { expiresIn },
                } as any; // Type assertion needed due to strict typing
            },
            inject: [ConfigService],
        }),
        MongooseModule.forFeature([
            { name: Patient.name, schema: PatientSchema },
            { name: Doctor.name, schema: DoctorSchema },
            { name: Admin.name, schema: AdminSchema },
        ]),
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy],
    exports: [AuthService, JwtStrategy, PassportModule],
})
export class AuthModule { }
