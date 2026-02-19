import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateStudentDto } from './dto/create.student.dto';
import { UpdateStudentDto } from './dto/update.student.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async create(createStudentDto: CreateStudentDto) {
    const existingStudent = await this.prisma.student.findFirst({
      where: {
        OR: [{ email: createStudentDto.email }, { phone: createStudentDto.phone }],
      },
    });

    if (existingStudent) {
      throw new BadRequestException('Email or phone already exists');
    }

    const hashedPassword = await bcrypt.hash(createStudentDto.password, 10);

    return this.prisma.student.create({
      data: {
        first_name: createStudentDto.first_name,
        last_name: createStudentDto.last_name,
        email: createStudentDto.email,
        phone: createStudentDto.phone,
        password: hashedPassword,
        birth_date: new Date(createStudentDto.birth_date),
        address: createStudentDto.address,
      },
    });
  }

  async findAll() {
    return this.prisma.student.findMany({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        birth_date: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        birth_date: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });

    if (!student) {
      throw new BadRequestException('Student not found');
    }

    return student;
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    const student = await this.prisma.student.findUnique({ where: { id } });

    if (!student) {
      throw new BadRequestException('Student not found');
    }

    const updateData: any = {
      update_at: new Date(),
    };

    if (updateStudentDto.first_name) updateData.first_name = updateStudentDto.first_name;
    if (updateStudentDto.last_name) updateData.last_name = updateStudentDto.last_name;
    if (updateStudentDto.email) updateData.email = updateStudentDto.email;
    if (updateStudentDto.phone) updateData.phone = updateStudentDto.phone;
    if (updateStudentDto.birth_date) updateData.birth_date = new Date(updateStudentDto.birth_date);
    if (updateStudentDto.address) updateData.address = updateStudentDto.address;
    if (updateStudentDto.status) updateData.status = updateStudentDto.status;

    return this.prisma.student.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        birth_date: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });
  }

  async remove(id: number) {
    const student = await this.prisma.student.findUnique({ where: { id } });

    if (!student) {
      throw new BadRequestException('Student not found');
    }

    return this.prisma.student.delete({ where: { id } });
  }

  async updatePhoto(id: number, photoPath: string) {
    const student = await this.prisma.student.findUnique({ where: { id } });

    if (!student) {
      throw new BadRequestException('Student not found');
    }

    return this.prisma.student.update({
      where: { id },
      data: { photo: photoPath, update_at: new Date() },
    });
  }
}
