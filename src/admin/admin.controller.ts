import {
    Controller,
    Get,
    Put,
    Param,
    UseGuards,
    Request,
    Query,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../schemas/user.schema';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
    constructor(private adminService: AdminService) { }

    @Get('doctors/pending')
    async getPendingDoctors() {
        return this.adminService.getPendingDoctors();
    }

    @Put('doctors/:id/approve')
    async approveDoctor(@Param('id') id: string, @Request() req: any) {
        const adminId = req.user.userId;
        return this.adminService.approveDoctor(id, adminId);
    }

    @Put('doctors/:id/reject')
    async rejectDoctor(@Param('id') id: string, @Request() req: any) {
        const adminId = req.user.userId;
        return this.adminService.rejectDoctor(id, adminId);
    }

    @Get('doctors')
    async getAllDoctors(@Query('status') status?: string) {
        return this.adminService.getAllDoctors(status);
    }

    @Get('patients')
    async getAllPatients() {
        return this.adminService.getAllPatients();
    }
}
