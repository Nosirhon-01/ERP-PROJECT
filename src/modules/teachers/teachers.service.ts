import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateTeacherDto } from './dto/create.teacher.dto';
import { UpdateTeacherDto } from './dto/update.teacher.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class TeachersService {
  constructor(private prisma: PrismaService) {}

  async create(createTeacherDto: CreateTeacherDto) {
    const existingTeacher = await this.prisma.teacher.findFirst({
      where: {
        OR: [{ email: createTeacherDto.email }, { phone: createTeacherDto.phone }],
      },
    });

    if (existingTeacher) {
      throw new BadRequestException('Email or phone already exists');
    }

    const hashedPassword = await bcrypt.hash(createTeacherDto.password, 10);

    return this.prisma.teacher.create({
      data: {
        ...createTeacherDto,
        password: hashedPassword,
      },
    });
  }

  async findAll() {
    return this.prisma.teacher.findMany({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });
  }

  async findOne(id: number) {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });

    if (!teacher) {
      throw new BadRequestException('Teacher not found');
    }

    return teacher;
  }

  async update(id: number, updateTeacherDto: UpdateTeacherDto) {
    const teacher = await this.prisma.teacher.findUnique({ where: { id } });

    if (!teacher) {
      throw new BadRequestException('Teacher not found');
    }

    const updateData: any = {
      ...updateTeacherDto,
      update_at: new Date(),
    };

    if (updateTeacherDto.password) {
      updateData.password = await bcrypt.hash(updateTeacherDto.password, 10);
    }

    return this.prisma.teacher.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });
  }

  async remove(id: number) {
    const teacher = await this.prisma.teacher.findUnique({ where: { id } });

    if (!teacher) {
      throw new BadRequestException('Teacher not found');
    }

    return this.prisma.teacher.delete({ where: { id } });
  }

  async updatePhoto(id: number, photoPath: string) {
    const teacher = await this.prisma.teacher.findUnique({ where: { id } });

    if (!teacher) {
      throw new BadRequestException('Teacher not found');
    }

    return this.prisma.teacher.update({
      where: { id },
      data: { photo: photoPath, update_at: new Date() },
    });
  }
}
