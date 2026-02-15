import {
    Controller,
    Get,
    Put,
    Body,
    UseGuards,
    Request,
    ValidationPipe,
    Query,
} from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../schemas/user.schema';

@Controller('doctor')
export class DoctorController {
    constructor(private doctorService: DoctorService) { }

    @Get('search')
    async searchDoctors(@Query('query') query: string) {
        return this.doctorService.searchDoctors(query || '');
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCTOR)
    async getProfile(@Request() req: any) {
        const doctorId = req.user.userId;
        return this.doctorService.getProfile(doctorId);
    }

    @Put('profile')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.DOCTOR)
    async updateProfile(
        @Request() req: any,
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        updateData: UpdateDoctorProfileDto,
    ) {
        const doctorId = req.user.userId;
        return this.doctorService.updateProfile(doctorId, updateData);
    }
}
