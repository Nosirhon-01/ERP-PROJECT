import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateHomeworkDto } from './dto/create.homework.dto';
import { UpdateHomeworkDto } from './dto/update.homework.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@Injectable()
export class HomeworkService {
  constructor(private prisma: PrismaService) {}

  async create(createHomeworkDto: CreateHomeworkDto) {
    return this.prisma.homework.create({
      data: createHomeworkDto,
      include: {
        lesson: true,
        teachers: true,
        users: true,
        groups: true,
        homeworkAnswerStudents: true,
      },
    });
  }

  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;

    const [data, total] = await Promise.all([
      this.prisma.homework.findMany({
        skip,
        take: limit,
        include: {
          lesson: true,
          teachers: true,
          users: true,
          groups: true,
          homeworkAnswerStudents: true,
        },
      }),
      this.prisma.homework.count(),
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
    return this.prisma.homework.findUnique({
      where: { id },
      include: {
        lesson: true,
        teachers: true,
        users: true,
        groups: true,
        homeworkAnswerStudents: true,
      },
    });
  }

  async update(id: number, updateHomeworkDto: UpdateHomeworkDto) {
    return this.prisma.homework.update({
      where: { id },
      data: updateHomeworkDto,
      include: {
        lesson: true,
        teachers: true,
        users: true,
        groups: true,
        homeworkAnswerStudents: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.homework.delete({
      where: { id },
    });
  }
}
