import {
    Controller,
    Post,
    Get,
    Put,
    Body,
    Param,
    Query,
    UseGuards,
    Request,
    ValidationPipe,
} from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { BookAppointmentDto } from './dto/appointment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../schemas/user.schema';

@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentController {
    constructor(private appointmentService: AppointmentService) { }

    @Post('book')
    @Roles(UserRole.PATIENT)
    async bookAppointment(
        @Request() req: any,
        @Body(new ValidationPipe({ whitelist: true })) dto: BookAppointmentDto,
    ) {
        return this.appointmentService.bookAppointment(req.user.userId, dto);
    }

    @Get('patient/my-appointments')
    @Roles(UserRole.PATIENT)
    async getMyAppointments(@Request() req: any) {
        return this.appointmentService.getPatientAppointments(req.user.userId);
    }

    @Get('doctor/my-schedule')
    @Roles(UserRole.DOCTOR)
    async getMySchedule(
        @Request() req: any,
        @Query('date') date?: string,
    ) {
        return this.appointmentService.getDoctorAppointments(req.user.userId, date);
    }

    @Put(':id/cancel')
    async cancelAppointment(@Param('id') id: string, @Request() req: any) {
        return this.appointmentService.cancelAppointment(
            id,
            req.user.userId,
            req.user.role,
        );
    }

    @Put(':id/complete')
    @Roles(UserRole.DOCTOR)
    async completeAppointment(@Param('id') id: string, @Request() req: any) {
        return this.appointmentService.completeAppointment(id, req.user.userId);
    }
}
