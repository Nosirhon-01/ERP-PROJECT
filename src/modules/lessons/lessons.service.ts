import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateLessonDto } from './dto/create.lesson.dto';
import { UpdateLessonDto } from './dto/update.lesson.dto';

@Injectable()
export class LessonsService {
  constructor(private prisma: PrismaService) {}

  async create(createLessonDto: CreateLessonDto) {
    return this.prisma.lesson.create({
      data: createLessonDto,
      include: {
        group: true,
        teachers: true,
        users: true,
      },
    });
  }

  async findAll() {
    return this.prisma.lesson.findMany({
      include: {
        group: true,
        teachers: true,
        users: true,
        attendances: true,
        homework: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.lesson.findUnique({
      where: { id },
      include: {
        group: true,
        teachers: true,
        users: true,
        attendances: true,
        homework: true,
      },
    });
  }

  async update(id: number, updateLessonDto: UpdateLessonDto) {
    return this.prisma.lesson.update({
      where: { id },
      data: updateLessonDto,
      include: {
        group: true,
        teachers: true,
        users: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.lesson.delete({
      where: { id },
    });
  }
}
