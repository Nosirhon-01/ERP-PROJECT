import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateRoomDto } from './dto/create.room.dto';
import { UpdateRoomDto } from './dto/update.room.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@Injectable()
export class RoomsService {
  constructor(private prisma: PrismaService) {}

  async create(createRoomDto: CreateRoomDto) {
    return await this.prisma.room.create({
      data: {
        name: createRoomDto.name,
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
      this.prisma.room.findMany({
        skip,
        take: limit,
        include: {
          groups: {
            include: {
              studentGroups: true,
            },
          },
        },
      }),
      this.prisma.room.count(),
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
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: {
        groups: {
          include: {
            courses: true,
            teachers: true,
            studentGroups: {
              include: {
                students: true,
              },
            },
          },
        },
      },
    });

    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }

    return room;
  }

  async update(id: number, updateRoomDto: UpdateRoomDto) {
    const room = await this.prisma.room.findUnique({ where: { id } });

    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }

    return await this.prisma.room.update({
      where: { id },
      data: updateRoomDto,
      include: {
        groups: true,
      },
    });
  }

  async deactivate(id: number) {
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: { groups: true },
    });

    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }

    // Deactivate all groups in this room
    if (room.groups.length > 0) {
      await this.prisma.group.updateMany({
        where: { room_id: id },
        data: { status: 'inactive' as any },
      });
    }

    // Soft delete - mark as deleted or keep the room but mark groups as inactive
    return await this.prisma.room.findUnique({
      where: { id },
      include: {
        groups: true,
      },
    });
  }

  async getStudentsByRoom(
    roomId: number,
    pagination: PaginationDto = { skip: 0, limit: 10 },
  ) {
    const skip = pagination.skip ?? 0;
    const limit = pagination.limit ?? 10;
    const room = await this.prisma.room.findUnique({
      where: { id: roomId },
      include: {
        groups: {
          include: {
            studentGroups: {
              include: {
                students: true,
              },
            },
          },
        },
      },
    });

    if (!room) {
      throw new NotFoundException(`Room with ID ${roomId} not found`);
    }

    // Extract all unique students from this room's groups
    const studentMap = new Map();
    room.groups.forEach((group) => {
      group.studentGroups.forEach((studentGroup) => {
        studentMap.set(studentGroup.students.id, studentGroup.students);
      });
    });

    const students = Array.from(studentMap.values());
    return {
      data: students.slice(skip, skip + limit),
      total: students.length,
      skip,
      limit,
      pageCount: Math.ceil(students.length / limit),
    };
  }
}
