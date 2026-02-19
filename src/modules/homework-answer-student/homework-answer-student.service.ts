import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateHomeworkAnswerStudentDto } from './dto/create.homework-answer-student.dto';
import { UpdateHomeworkAnswerStudentDto } from './dto/update.homework-answer-student.dto';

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

  async findAll() {
    return this.prisma.homeworkAnswerStudent.findMany({
      include: {
        students: true,
        homework: true,
        homeworkResults: true,
      },
    });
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
