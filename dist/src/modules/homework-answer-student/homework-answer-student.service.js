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
exports.HomeworkAnswerStudentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let HomeworkAnswerStudentService = class HomeworkAnswerStudentService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createHomeworkAnswerStudentDto) {
        return this.prisma.homeworkAnswerStudent.create({
            data: createHomeworkAnswerStudentDto,
            include: {
                students: true,
                homework: true,
                homeworkResults: true,
            },
        });
    }
    async findAll(pagination = { skip: 0, limit: 10 }) {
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
    async findOne(id) {
        return this.prisma.homeworkAnswerStudent.findUnique({
            where: { id },
            include: {
                students: true,
                homework: true,
                homeworkResults: true,
            },
        });
    }
    async update(id, updateHomeworkAnswerStudentDto) {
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
    async remove(id) {
        return this.prisma.homeworkAnswerStudent.delete({
            where: { id },
        });
    }
};
exports.HomeworkAnswerStudentService = HomeworkAnswerStudentService;
exports.HomeworkAnswerStudentService = HomeworkAnswerStudentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HomeworkAnswerStudentService);
//# sourceMappingURL=homework-answer-student.service.js.map