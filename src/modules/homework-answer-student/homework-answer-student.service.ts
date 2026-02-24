import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateHomeworkAnswerStudentDto } from './dto/create.homework-answer-student.dto';
import { UpdateHomeworkAnswerStudentDto } from './dto/update.homework-answer-student.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@Injectable()
export class HomeworkAnswerStudentService {
  constructor(private prisma: PrismaService) {}

  async create(createHomeworkAnswerStudentDto: CreateHomeworkAnswerStudentDto) {
    return this.prisma.homeworkAnswerStudent.create({
      data: createHomeworkAnswerStudentDto,
      include: {
        students: true,
        homework: true,
        homeworkResults: true,
      },
    });
  }

  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;

    const [data, total] = await Promise.all([
      this.prisma.homeworkAnswerStudent.findMany({
        skip,
        take: limit,
        include: {
          students: true,
          homework: true,
          homeworkResults: true,
        },
      }),
      this.prisma.homeworkAnswerStudent.count(),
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
    return this.prisma.homeworkAnswerStudent.findUnique({
      where: { id },
      include: {
        students: true,
        homework: true,
        homeworkResults: true,
      },
    });
  }

  async update(id: number, updateHomeworkAnswerStudentDto: UpdateHomeworkAnswerStudentDto) {
    return this.prisma.homeworkAnswerStudent.update({
      where: { id },
      data: updateHomeworkAnswerStudentDto,
      include: {
        students: true,
        homework: true,
        homeworkResults: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.homeworkAnswerStudent.delete({
      where: { id },
    });
  }
}
