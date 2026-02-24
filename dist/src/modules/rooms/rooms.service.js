"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let RoomsService = class RoomsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createRoomDto) {
        return await this.prisma.room.create({
            data: {
                name: createRoomDto.name,
            },
            include: {
                groups: true,
            },
        });
    }
    async findAll(pagination = { skip: 0, limit: 10 }) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Room with ID ${id} not found`);
        }
        return room;
    }
    async update(id, updateRoomDto) {
        const room = await this.prisma.room.findUnique({ where: { id } });
        if (!room) {
            throw new common_1.NotFoundException(`Room with ID ${id} not found`);
        }
        return await this.prisma.room.update({
            where: { id },
            data: updateRoomDto,
            include: {
                groups: true,
            },
        });
    }
    async deactivate(id) {
        const room = await this.prisma.room.findUnique({
            where: { id },
            include: { groups: true },
        });
        if (!room) {
            throw new common_1.NotFoundException(`Room with ID ${id} not found`);
        }
        if (room.groups.length > 0) {
            await this.prisma.group.updateMany({
                where: { room_id: id },
                data: { status: 'inactive' },
            });
        }
        return await this.prisma.room.findUnique({
            where: { id },
            include: {
                groups: true,
            },
        });
    }
    async getStudentsByRoom(roomId, pagination = { skip: 0, limit: 10 }) {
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
            throw new common_1.NotFoundException(`Room with ID ${roomId} not found`);
        }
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
};
exports.RoomsService = RoomsService;
exports.RoomsService = RoomsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RoomsService);
//# sourceMappingURL=rooms.service.js.map