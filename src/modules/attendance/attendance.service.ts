import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create.attendance.dto';
import { UpdateAttendanceDto } from './dto/update.attendance.dto';
import { PaginationDto } from '../../dto/pagination.dto';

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

  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;

    const [data, total] = await Promise.all([
      this.prisma.attendance.findMany({
        skip,
        take: limit,
        include: {
          lesson: true,
          teachers: true,
          users: true,
          students: true,
        },
      }),
      this.prisma.attendance.count(),
    ]);

    return {
      data,
      total,
      skip,
      limit,
      pageCount: Math.ceil(total / limit),
    };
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
