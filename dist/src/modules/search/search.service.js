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
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let SearchService = class SearchService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async searchTeachersByName(name) {
        return await this.prisma.teacher.findMany({
            where: {
                OR: [
                    {
                        first_name: {
                            contains: name,
                            mode: 'insensitive',
                        },
                    },
                    {
                        last_name: {
                            contains: name,
                            mode: 'insensitive',
                        },
                    },
                ],
            },
            include: {
                groups: {
                    include: {
                        courses: true,
                        rooms: true,
                    },
                },
            },
        });
    }
    async searchStudentById(studentId) {
        const student = await this.prisma.student.findUnique({
            where: { id: studentId },
            include: {
                studentGroups: {
                    include: {
                        groups: {
                            include: {
                                courses: true,
                                teachers: true,
                                rooms: true,
                            },
                        },
                    },
                },
            },
        });
        if (!student) {
            throw new common_1.NotFoundException(`Student with this  ID ${studentId} not found`);
        }
        return student;
    }
    async searchStudentByEmail(email) {
        const student = await this.prisma.student.findUnique({
            where: { email },
            include: {
                studentGroups: {
                    include: {
                        groups: {
                            include: {
                                courses: true,
                                teachers: true,
                                rooms: true,
                            },
                        },
                    },
                },
            },
        });
        if (!student) {
            throw new common_1.NotFoundException(`Student with this email ${email} not found`);
        }
        return student;
    }
    async getTeacherGroups(teacherId) {
        const teacher = await this.prisma.teacher.findUnique({
            where: { id: teacherId },
            include: {
                groups: {
                    include: {
                        courses: true,
                        rooms: true,
                        studentGroups: {
                            include: {
                                students: true,
                            },
                        },
                    },
                },
            },
        });
        if (!teacher) {
            throw new common_1.NotFoundException(`Teacher with this ID ${teacherId} not found`);
        }
        return teacher;
    }
    async getStudentsByRoomId(roomId, pagination = { skip: 0, limit: 10 }) {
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
            throw new common_1.NotFoundException(`Room with this ID ${roomId} not found`);
        }
        const studentMap = new Map();
        room.groups.forEach((group) => {
            group.studentGroups.forEach((studentGroup) => {
                studentMap.set(studentGroup.students.id, studentGroup.students);
            });
        });
        const students = Array.from(studentMap.values());
        return {
            room: {
                id: room.id,
                name: room.name,
            },
            students: students.slice(skip, skip + limit),
            total_students: studentMap.size,
            skip,
            limit,
            pageCount: Math.ceil(studentMap.size / limit),
        };
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SearchService);
//# sourceMappingURL=search.service.js.map