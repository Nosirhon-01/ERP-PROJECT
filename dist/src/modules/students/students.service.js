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
    async create(createStudentDto) {
        const existingStudent = await this.prisma.student.findFirst({
            where: {
                OR: [{ email: createStudentDto.email }, { phone: createStudentDto.phone }],
            },
        });
        if (existingStudent) {
            throw new common_1.BadRequestException('Email or phone already exists');
        }
        const hashedPassword = await bcrypt.hash(createStudentDto.password, 10);
        return this.prisma.student.create({
            data: {
                first_name: createStudentDto.first_name,
                last_name: createStudentDto.last_name,
                email: createStudentDto.email,
                phone: createStudentDto.phone,
                password: hashedPassword,
                birth_date: new Date(createStudentDto.birth_date),
                address: createStudentDto.address,
            },
        });
    }
    async findAll() {
        return this.prisma.student.findMany({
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
            throw new common_1.BadRequestException('Student not found');
        }
        return student;
    }
    async update(id, updateStudentDto) {
        const student = await this.prisma.student.findUnique({ where: { id } });
        if (!student) {
            throw new common_1.BadRequestException('Student not found');
        }
        const updateData = {
            update_at: new Date(),
        };
        if (updateStudentDto.first_name)
            updateData.first_name = updateStudentDto.first_name;
        if (updateStudentDto.last_name)
            updateData.last_name = updateStudentDto.last_name;
        if (updateStudentDto.email)
            updateData.email = updateStudentDto.email;
        if (updateStudentDto.phone)
            updateData.phone = updateStudentDto.phone;
        if (updateStudentDto.birth_date)
            updateData.birth_date = new Date(updateStudentDto.birth_date);
        if (updateStudentDto.address)
            updateData.address = updateStudentDto.address;
        if (updateStudentDto.status)
            updateData.status = updateStudentDto.status;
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
            throw new common_1.BadRequestException('Student not found');
        }
        return this.prisma.student.delete({ where: { id } });
    }
    async updatePhoto(id, photoPath) {
        const student = await this.prisma.student.findUnique({ where: { id } });
        if (!student) {
            throw new common_1.BadRequestException('Student not found');
        }
        return this.prisma.student.update({
            where: { id },
            data: { photo: photoPath, update_at: new Date() },
        });
    }
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StudentsService);
//# sourceMappingURL=students.service.js.map