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
exports.HomeworkService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let HomeworkService = class HomeworkService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createHomeworkDto) {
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
    async findAll(pagination = { skip: 0, limit: 10 }) {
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
    async findOne(id) {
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
    async update(id, updateHomeworkDto) {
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
    async remove(id) {
        return this.prisma.homework.delete({
            where: { id },
        });
    }
};
exports.HomeworkService = HomeworkService;
exports.HomeworkService = HomeworkService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HomeworkService);
//# sourceMappingURL=homework.service.js.map