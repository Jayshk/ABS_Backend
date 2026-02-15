import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Doctor, DoctorDocument } from '../schemas/doctor.schema';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';

@Injectable()
export class DoctorService {
    constructor(
        @InjectModel(Doctor.name) private doctorModel: Model<DoctorDocument>,
    ) { }

    async getProfile(doctorId: string): Promise<any> {
        const doctor = await this.doctorModel
            .findById(doctorId)
            .select('-password');

        if (!doctor) {
            throw new NotFoundException('Doctor profile not found');
        }

        return doctor;
    }

    async updateProfile(
        doctorId: string,
        updateData: UpdateDoctorProfileDto,
    ): Promise<any> {
        const doctor = await this.doctorModel.findById(doctorId);

        if (!doctor) {
            throw new NotFoundException('Doctor profile not found');
        }

        // Update only the fields provided
        Object.keys(updateData).forEach((key) => {
            if (updateData[key] !== undefined) {
                doctor[key] = updateData[key];
            }
        });

        await doctor.save();

        const doctorObject = doctor.toObject();
        const { password, ...doctorResponse } = doctorObject as any;

        return {
            message: 'Profile updated successfully',
            doctor: doctorResponse,
        };
    }

    async searchDoctors(query: string): Promise<any> {
        const searchRegex = new RegExp(query, 'i');

        const doctors = await this.doctorModel
            .find({
                approvalStatus: 'approved',
                $or: [
                    { firstName: searchRegex },
                    { lastName: searchRegex },
                    { specialization: searchRegex },
                    { department: searchRegex },
                ],
            })
            .select('-password -licenseNumber -consultationFee'); // Hide sensitive/irrelevant info if needed

        return doctors;
    }
}
