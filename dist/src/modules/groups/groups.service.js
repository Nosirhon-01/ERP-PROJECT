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
exports.GroupsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const client_1 = require("@prisma/client");
let GroupsService = class GroupsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createGroupDto) {
        console.log('GroupsService.create called with:', createGroupDto);
        const existingGroup = await this.prisma.group.findFirst({
            where: { name: createGroupDto.name },
        });
        if (existingGroup) {
            throw new common_1.BadRequestException('Group name already exists');
        }
        const [course, teacher, room] = await Promise.all([
            this.prisma.course.findUnique({ where: { id: createGroupDto.course_id } }),
            this.prisma.teacher.findUnique({ where: { id: createGroupDto.teacher_id } }),
            this.prisma.room.findUnique({ where: { id: createGroupDto.room_id } }),
        ]);
        if (!course) {
            throw new common_1.BadRequestException('Course not found');
        }
        if (!teacher) {
            throw new common_1.BadRequestException('Teacher not found');
        }
        if (!room) {
            throw new common_1.BadRequestException('Room not found');
        }
        try {
            return await this.prisma.group.create({
                data: {
                    name: createGroupDto.name,
                    description: createGroupDto.description,
                    course_id: createGroupDto.course_id,
                    teacher_id: createGroupDto.teacher_id,
                    room_id: createGroupDto.room_id,
                    start_date: new Date(createGroupDto.start_date),
                    week_day: createGroupDto.week_day,
                    start_time: createGroupDto.start_time,
                    max_student: createGroupDto.max_student,
                },
                include: {
                    courses: true,
                    teachers: true,
                    rooms: true,
                },
            });
        }
        catch (error) {
            console.error('GroupsService.create error:', error);
            throw error;
        }
    }
    async addUserToGroup(groupId, userId) {
        const group = await this.prisma.group.findUnique({ where: { id: groupId } });
        if (!group) {
            throw new common_1.BadRequestException('Group not found');
        }
        const student = await this.prisma.student.findUnique({ where: { id: userId } });
        if (!student) {
            throw new common_1.BadRequestException('Student not found');
        }
        const existing = await this.prisma.studentGroup.findFirst({
            where: { student_id: userId, group_id: groupId },
        });
        if (existing) {
            return this.findOne(groupId);
        }
        const currentCount = await this.prisma.studentGroup.count({ where: { group_id: groupId, status: 'active' } });
        if (group.max_student && currentCount >= group.max_student) {
            throw new common_1.BadRequestException('Group is full');
        }
        await this.prisma.studentGroup.create({
            data: {
                student_id: userId,
                group_id: groupId,
            },
        });
        return this.findOne(groupId);
    }
    async findAll(pagination = { skip: 0, limit: 10 }) {
        const skip = pagination.skip ?? 0;
        const limit = pagination.limit ?? 10;
        const [data, total] = await Promise.all([
            this.prisma.group.findMany({
                skip,
                take: limit,
                select: {
                    id: true,
                    name: true,
                    description: true,
                    course_id: true,
                    teacher_id: true,
                    room_id: true,
                    start_date: true,
                    week_day: true,
                    start_time: true,
                    max_student: true,
                    status: true,
                    created_at: true,
                    update_at: true,
                    courses: {
                        select: {
                            id: true,
                            name: true,
                            level: true,
                        },
                    },
                    teachers: {
                        select: {
                            id: true,
                            first_name: true,
                            last_name: true,
                            email: true,
                            phone: true,
                        },
                    },
                    rooms: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            }),
            this.prisma.group.count(),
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
        const group = await this.prisma.group.findUnique({
            where: { id },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
                studentGroups: {
                    include: {
                        students: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                email: true,
                                phone: true,
                                birth_date: true,
                                address: true,
                                photo: true,
                                status: true,
                            },
                        },
                    },
                },
            },
        });
        if (!group) {
            throw new common_1.BadRequestException('Group not found');
        }
        return group;
    }
    async findByName(name) {
        const group = await this.prisma.group.findFirst({
            where: { name },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
                studentGroups: {
                    include: {
                        students: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                email: true,
                                phone: true,
                                birth_date: true,
                                address: true,
                                photo: true,
                                status: true,
                            },
                        },
                    },
                },
            },
        });
        if (!group) {
            throw new common_1.BadRequestException('Group not found');
        }
        return group;
    }
    async update(id, updateGroupDto) {
        const group = await this.prisma.group.findUnique({ where: { id } });
        if (!group) {
            throw new common_1.BadRequestException('Group not found');
        }
        if (updateGroupDto.name && updateGroupDto.name !== group.name) {
            const existingGroup = await this.prisma.group.findFirst({
                where: { name: updateGroupDto.name },
            });
            if (existingGroup) {
                throw new common_1.BadRequestException('Group name already exists');
            }
        }
        if (updateGroupDto.course_id && updateGroupDto.course_id !== group.course_id) {
            const course = await this.prisma.course.findUnique({
                where: { id: updateGroupDto.course_id },
            });
            if (!course) {
                throw new common_1.BadRequestException('Course not found');
            }
        }
        if (updateGroupDto.teacher_id && updateGroupDto.teacher_id !== group.teacher_id) {
            const teacher = await this.prisma.teacher.findUnique({
                where: { id: updateGroupDto.teacher_id },
            });
            if (!teacher) {
                throw new common_1.BadRequestException('Teacher not found');
            }
        }
        if (updateGroupDto.room_id && updateGroupDto.room_id !== group.room_id) {
            const room = await this.prisma.room.findUnique({
                where: { id: updateGroupDto.room_id },
            });
            if (!room) {
                throw new common_1.BadRequestException('Room not found');
            }
        }
        const updateData = {
            update_at: new Date(),
        };
        if (updateGroupDto.name)
            updateData.name = updateGroupDto.name;
        if (updateGroupDto.description)
            updateData.description = updateGroupDto.description;
        if (updateGroupDto.course_id)
            updateData.course_id = updateGroupDto.course_id;
        if (updateGroupDto.teacher_id)
            updateData.teacher_id = updateGroupDto.teacher_id;
        if (updateGroupDto.room_id)
            updateData.room_id = updateGroupDto.room_id;
        if (updateGroupDto.start_date)
            updateData.start_date = new Date(updateGroupDto.start_date);
        if (updateGroupDto.week_day)
            updateData.week_day = updateGroupDto.week_day;
        if (updateGroupDto.start_time)
            updateData.start_time = updateGroupDto.start_time;
        if (updateGroupDto.max_student)
            updateData.max_student = updateGroupDto.max_student;
        if (updateGroupDto.status)
            updateData.status = updateGroupDto.status;
        return this.prisma.group.update({
            where: { id },
            data: updateData,
            include: {
                courses: true,
                teachers: true,
                rooms: true,
                studentGroups: {
                    include: {
                        students: true,
                    },
                },
            },
        });
    }
    async remove(id) {
        const group = await this.prisma.group.findUnique({ where: { id } });
        if (!group) {
            throw new common_1.BadRequestException('Group not found');
        }
        return this.prisma.group.update({
            where: { id },
            data: {
                status: client_1.GroupStatus.unactivated,
                update_at: new Date(),
            },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
            },
        });
    }
    async searchByGroupName(name, pagination = { skip: 0, limit: 10 }) {
        const skip = pagination.skip ?? 0;
        const limit = pagination.limit ?? 10;
        const where = {
            name: {
                contains: name,
                mode: 'insensitive',
            },
        };
        const [groups, total] = await Promise.all([
            this.prisma.group.findMany({
                where,
                skip,
                take: limit,
                include: {
                    courses: {
                        select: {
                            id: true,
                            name: true,
                            level: true,
                        },
                    },
                    teachers: {
                        select: {
                            id: true,
                            first_name: true,
                            last_name: true,
                            email: true,
                            phone: true,
                        },
                    },
                    rooms: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                    studentGroups: {
                        include: {
                            students: {
                                select: {
                                    id: true,
                                    first_name: true,
                                    last_name: true,
                                    email: true,
                                    phone: true,
                                    birth_date: true,
                                    address: true,
                                    photo: true,
                                    status: true,
                                    created_at: true,
                                    update_at: true,
                                },
                            },
                        },
                    },
                },
            }),
            this.prisma.group.count({ where }),
        ]);
        if (groups.length === 0) {
            throw new common_1.BadRequestException('No groups found matching the search criteria');
        }
        return {
            data: groups,
            total,
            skip,
            limit,
            pageCount: Math.ceil(total / limit),
        };
    }
};
exports.GroupsService = GroupsService;
exports.GroupsService = GroupsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GroupsService);
//# sourceMappingURL=groups.service.js.map