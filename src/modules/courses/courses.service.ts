import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateCourseDto } from './dto/create.course.dto';
import { UpdateCourseDto } from './dto/update.course.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(createCourseDto: CreateCourseDto) {
    return await this.prisma.course.create({
      data: {
        name: createCourseDto.name,
        description: createCourseDto.description || null,
        price: createCourseDto.price,
        duration_month: createCourseDto.duration_month,
        duration_hours: createCourseDto.duration_hours,
        level: createCourseDto.level,
      },
      include: {
        groups: true,
      },
    });
  }

  async findAll(pagination: PaginationDto = { skip: 0, limit: 10 }) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;

    const [data, total] = await Promise.all([
      this.prisma.course.findMany({
        skip,
        take: limit,
        include: {
          groups: {
            include: {
              teachers: true,
              rooms: true,
            },
          },
        },
      }),
      this.prisma.course.count(),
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
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        groups: {
          include: {
            teachers: true,
            rooms: true,
            studentGroups: true,
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  async update(id: number, updateCourseDto: UpdateCourseDto) {
    const course = await this.prisma.course.findUnique({ where: { id } });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    const updateData: any = {};
    if (updateCourseDto.name) updateData.name = updateCourseDto.name;
    if (updateCourseDto.description !== undefined)
      updateData.description = updateCourseDto.description;
    if (updateCourseDto.price !== undefined)
      updateData.price = updateCourseDto.price;
    if (updateCourseDto.duration_month !== undefined)
      updateData.duration_month = updateCourseDto.duration_month;
    if (updateCourseDto.duration_hours !== undefined)
      updateData.duration_hours = updateCourseDto.duration_hours;
    if (updateCourseDto.level !== undefined)
      updateData.level = updateCourseDto.level;

    return await this.prisma.course.update({
      where: { id },
      data: updateData,
      include: {
        groups: true,
      },
    });
  }

  async delete(id: number) {
    const course = await this.prisma.course.findUnique({ where: { id } });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

   
    await this.prisma.studentGroup.deleteMany({
      where: {
        groups: {
          course_id: id,
        },
      },
    });

    await this.prisma.group.deleteMany({
      where: { course_id: id },
    });

    return await this.prisma.course.delete({
      where: { id },
    });
  }
}
