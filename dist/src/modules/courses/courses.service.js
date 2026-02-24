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
exports.CoursesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let CoursesService = class CoursesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCourseDto) {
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
    async findAll(pagination = { skip: 0, limit: 10 }) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        return course;
    }
    async update(id, updateCourseDto) {
        const course = await this.prisma.course.findUnique({ where: { id } });
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        const updateData = {};
        if (updateCourseDto.name)
            updateData.name = updateCourseDto.name;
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
    async delete(id) {
        const course = await this.prisma.course.findUnique({ where: { id } });
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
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
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CoursesService);
//# sourceMappingURL=courses.service.js.map