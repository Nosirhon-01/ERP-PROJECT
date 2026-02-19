import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create.attendance.dto';
import { UpdateAttendanceDto } from './dto/update.attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async create(createAttendanceDto: CreateAttendanceDto) {
    return this.prisma.attendance.create({
      data: createAttendanceDto,
      include: {
        lesson: true,
        teachers: true,
        users: true,
        students: true,
      },
    });
  }

  async findAll() {
    return this.prisma.attendance.findMany({
      include: {
        lesson: true,
        teachers: true,
        users: true,
        students: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.attendance.findUnique({
      where: { id },
      include: {
        lesson: true,
        teachers: true,
        users: true,
        students: true,
      },
    });
  }

  async update(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    return this.prisma.attendance.update({
      where: { id },
      data: updateAttendanceDto,
      include: {
        lesson: true,
        teachers: true,
        users: true,
        students: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.attendance.delete({
      where: { id },
    });
  }
}
