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
exports.LessonsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let LessonsService = class LessonsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const group = await this.prisma.group.findUnique({
            where: { id: dto.group_id },
        });
        if (!group) {
            throw new common_1.NotFoundException('Group not found');
        }
        if (dto.teacher_id) {
            const teacher = await this.prisma.teacher.findUnique({
                where: { id: dto.teacher_id },
            });
            if (!teacher) {
                throw new common_1.NotFoundException('Teacher not found');
            }
        }
        if (dto.user_id) {
            const user = await this.prisma.user.findUnique({
                where: { id: dto.user_id },
            });
            if (!user) {
                throw new common_1.NotFoundException('User not found');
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
    async findAll(pagination = { skip: 0, limit: 10 }) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException('Lesson not found');
        }
        return lesson;
    }
    async update(id, dto) {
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.lesson.delete({
            where: { id },
        });
    }
};
exports.LessonsService = LessonsService;
exports.LessonsService = LessonsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LessonsService);
//# sourceMappingURL=lessons.service.js.map