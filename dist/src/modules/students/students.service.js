"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const bcrypt = __importStar(require("bcrypt"));
let StudentsService = class StudentsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const existingStudent = await this.prisma.student.findFirst({
            where: {
                OR: [{ email: dto.email }, { phone: dto.phone }],
            },
        });
        if (existingStudent) {
            throw new common_1.BadRequestException('Email yoki telefon raqami allaqachon mavjud');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const data = {
            first_name: dto.first_name,
            last_name: dto.last_name,
            email: dto.email,
            phone: dto.phone,
            password: hashedPassword,
            address: dto.address,
        };
        if (dto.birth_date) {
            const parsed = new Date(dto.birth_date);
            if (isNaN(parsed.getTime())) {
                throw new common_1.BadRequestException("Noto'g'ri tug'ilgan sana formati (YYYY-MM-DD kutilmoqda)");
            }
            data.birth_date = parsed;
        }
        return this.prisma.student.create({
            data,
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
        });
    }
    async findAll(pagination = { skip: 0, limit: 10 }) {
        const skip = pagination.skip ?? 0;
        const limit = pagination.limit ?? 10;
        const [data, total] = await Promise.all([
            this.prisma.student.findMany({
                skip,
                take: limit,
                orderBy: { id: 'desc' },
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
            }),
            this.prisma.student.count(),
        ]);
        return {
            data,
            total,
            skip,
            limit,
            pageCount: limit > 0 ? Math.ceil(total / limit) : 1,
        };
    }
    async findOne(id) {
        const student = await this.prisma.student.findUnique({
            where: { id },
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
        });
        if (!student) {
            throw new common_1.BadRequestException('Talaba topilmadi');
        }
        return student;
    }
    async update(id, dto) {
        const student = await this.prisma.student.findUnique({ where: { id } });
        if (!student) {
            throw new common_1.BadRequestException('Talaba topilmadi');
        }
        const updateData = {
            update_at: new Date(),
        };
        if (dto.first_name !== undefined)
            updateData.first_name = dto.first_name;
        if (dto.last_name !== undefined)
            updateData.last_name = dto.last_name;
        if (dto.email !== undefined)
            updateData.email = dto.email;
        if (dto.phone !== undefined)
            updateData.phone = dto.phone;
        if (dto.address !== undefined)
            updateData.address = dto.address;
        if (dto.status !== undefined)
            updateData.status = dto.status;
        if (dto.birth_date !== undefined) {
            if (dto.birth_date === null) {
                updateData.birth_date = null;
            }
            else {
                const parsed = new Date(dto.birth_date);
                if (isNaN(parsed.getTime())) {
                    throw new common_1.BadRequestException("Noto'g'ri tug'ilgan sana formati (YYYY-MM-DD kutilmoqda)");
                }
                updateData.birth_date = parsed;
            }
        }
        return this.prisma.student.update({
            where: { id },
            data: updateData,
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
        });
    }
    async remove(id) {
        const student = await this.prisma.student.findUnique({ where: { id } });
        if (!student) {
            throw new common_1.BadRequestException('Talaba topilmadi');
        }
        return this.prisma.student.delete({ where: { id } });
    }
    async updatePhoto(id, photoPath) {
        const student = await this.prisma.student.findUnique({ where: { id } });
        if (!student) {
            throw new common_1.BadRequestException('Talaba topilmadi');
        }
        return this.prisma.student.update({
            where: { id },
            data: {
                photo: photoPath,
                update_at: new Date(),
            },
            select: {
                id: true,
                first_name: true,
                last_name: true,
                email: true,
                phone: true,
                photo: true,
                status: true,
                update_at: true,
            },
        });
    }
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StudentsService);
//# sourceMappingURL=students.service.js.map