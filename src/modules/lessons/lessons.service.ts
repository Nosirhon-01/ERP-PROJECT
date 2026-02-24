import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateLessonDto } from './dto/create.lesson.dto';
import { UpdateLessonDto } from './dto/update.lesson.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@Injectable()
export class LessonsService {
  constructor(private prisma: PrismaService) {}


  async create(dto: CreateLessonDto) {
 
    const group = await this.prisma.group.findUnique({
      where: { id: dto.group_id },
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }

 
    if (dto.teacher_id) {
      const teacher = await this.prisma.teacher.findUnique({
        where: { id: dto.teacher_id },
      });

      if (!teacher) {
        throw new NotFoundException('Teacher not found');
      }
    }

  
    if (dto.user_id) {
      const user = await this.prisma.user.findUnique({
        where: { id: dto.user_id },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }
    }

    return this.prisma.lesson.create({
      data: {
        topic: dto.topic,
        description: dto.description,

        group: {
          connect: { id: dto.group_id },
        },

        ...(dto.teacher_id && {
          teachers: {
            connect: { id: dto.teacher_id },
          },
        }),

        ...(dto.user_id && {
          users: {
            connect: { id: dto.user_id },
          },
        }),
      },
      include: {
        group: true,
        teachers: true,
        users: true,
      },
    });
  }


  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;

    const [data, total] = await Promise.all([
      this.prisma.lesson.findMany({
        skip,
        take: limit,
        include: {
          group: true,
          teachers: true,
          users: true,
          attendances: true,
          homework: true,
        },
      }),
      this.prisma.lesson.count(),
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
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: {
        group: true,
        teachers: true,
        users: true,
        attendances: true,
        homework: true,
      },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    return lesson;
  }

 
  async update(id: number, dto: UpdateLessonDto) {
    await this.findOne(id); 

    return this.prisma.lesson.update({
      where: { id },
      data: {
        topic: dto.topic,
        description: dto.description,

        ...(dto.group_id && {
          group: {
            connect: { id: dto.group_id },
          },
        }),

        ...(dto.teacher_id && {
          teachers: {
            connect: { id: dto.teacher_id },
          },
        }),

        ...(dto.user_id && {
          users: {
            connect: { id: dto.user_id },
          },
        }),
      },
      include: {
        group: true,
        teachers: true,
        users: true,
      },
    });
  }


  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.lesson.delete({
      where: { id },
    });
  }
}
