import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateStudentDto } from './dto/create.student.dto';
import { UpdateStudentDto } from './dto/update.student.dto';
import { PaginationDto } from '../../dto/pagination.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  // ================= CREATE =================
  async create(dto: CreateStudentDto) {
    const existingStudent = await this.prisma.student.findFirst({
      where: {
        OR: [{ email: dto.email }, { phone: dto.phone }],
      },
    });

    if (existingStudent) {
      throw new BadRequestException(
        'Email yoki telefon raqami allaqachon mavjud',
      );
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const data: any = {
      first_name: dto.first_name,
      last_name: dto.last_name,
      email: dto.email,
      phone: dto.phone,
      password: hashedPassword,
      address: dto.address,
    };

    if (dto.birth_date) {
      const parsed = new Date(dto.birth_date);
      if (isNaN(parsed.getTime())) {
        throw new BadRequestException(
          "Noto'g'ri tug'ilgan sana formati (YYYY-MM-DD kutilmoqda)",
        );
      }
      data.birth_date = parsed;
    }

    return this.prisma.student.create({
      data,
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

  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;

    const [data, total] = await Promise.all([
      this.prisma.student.findMany({
        skip,
        take: limit,
        orderBy: { id: 'desc' },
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
      }),
      this.prisma.student.count(),
    ]);

    return {
      data,
      total,
      skip,
      limit,
      pageCount: limit > 0 ? Math.ceil(total / limit) : 1,
    };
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
      throw new BadRequestException('Talaba topilmadi');
    }

    return student;
  }

  async update(id: number, dto: UpdateStudentDto) {
    const student = await this.prisma.student.findUnique({ where: { id } });

    if (!student) {
      throw new BadRequestException('Talaba topilmadi');
    }

    const updateData: any = {
      update_at: new Date(),
    };

    if (dto.first_name !== undefined) updateData.first_name = dto.first_name;
    if (dto.last_name !== undefined) updateData.last_name = dto.last_name;
    if (dto.email !== undefined) updateData.email = dto.email;
    if (dto.phone !== undefined) updateData.phone = dto.phone;
    if (dto.address !== undefined) updateData.address = dto.address;
    if (dto.status !== undefined) updateData.status = dto.status;

    if (dto.birth_date !== undefined) {
      if (dto.birth_date === null) {
        updateData.birth_date = null;
      } else {
        const parsed = new Date(dto.birth_date);
        if (isNaN(parsed.getTime())) {
          throw new BadRequestException(
            "Noto'g'ri tug'ilgan sana formati (YYYY-MM-DD kutilmoqda)",
          );
        }
        updateData.birth_date = parsed;
      }
    }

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
      throw new BadRequestException('Talaba topilmadi');
    }

    return this.prisma.student.delete({ where: { id } });
  }

  async updatePhoto(id: number, photoPath: string) {
    const student = await this.prisma.student.findUnique({ where: { id } });

    if (!student) {
      throw new BadRequestException('Talaba topilmadi');
    }

    return this.prisma.student.update({
      where: { id },
      data: {
        photo: photoPath,
        update_at: new Date(),
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        photo: true,
        status: true,
        update_at: true,
      },
    });
  }
}
