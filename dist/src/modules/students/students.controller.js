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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const multer_1 = require("multer");
const path_1 = require("path");
const students_service_1 = require("./students.service");
const create_student_dto_1 = require("./dto/create.student.dto");
const update_student_dto_1 = require("./dto/update.student.dto");
const pagination_dto_1 = require("../../dto/pagination.dto");
const jwt_guard_1 = require("../../guard/jwt.guard");
const role_guard_1 = require("../../guard/role.guard");
const roles_decorator_1 = require("../../guard/roles.decorator");
const client_1 = require("@prisma/client");
let StudentsController = class StudentsController {
    studentsService;
    constructor(studentsService) {
        this.studentsService = studentsService;
    }
    async create(createStudentDto) {
        return this.studentsService.create(createStudentDto);
    }
    async findAll(pagination) {
        return this.studentsService.findAll(pagination);
    }
    async findOne(id) {
        return this.studentsService.findOne(id);
    }
    async update(id, updateStudentDto) {
        return this.studentsService.update(id, updateStudentDto);
    }
    async remove(id) {
        return this.studentsService.remove(id);
    }
    async uploadPhoto(id, file) {
        if (!file) {
            throw new common_1.BadRequestException('Fayl yuklanmadi');
        }
        return this.studentsService.updatePhoto(id, `/uploads/students/${file.filename}`);
    }
};
exports.StudentsController = StudentsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPERADMIN, client_1.Role.ADMIN),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Student muvaffaqiyatli yaratildi' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Notogri sorov' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Ruxsat berilmagan' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Kirish taqiqlangan' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_student_dto_1.CreateStudentDto]),
    __metadata("design:returntype", Promise)
], StudentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPERADMIN, client_1.Role.ADMIN),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiQuery)({ name: 'skip', required: false, type: Number, description: 'Necha yozuv otkazib yuborish' }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number, description: 'Necha yozuv qaytarish (default: 10)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Talabalar ro‘yxati (pagination bilan)' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Ruxsat berilmagan' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationDto]),
    __metadata("design:returntype", Promise)
], StudentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Talaba malumotlari' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Ruxsat berilmagan' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Talaba topilmadi' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], StudentsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPERADMIN, client_1.Role.ADMIN),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Talaba malumotlari yangilandi' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Notogri sorov' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Ruxsat berilmagan' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Kirish taqiqlangan' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_student_dto_1.UpdateStudentDto]),
    __metadata("design:returntype", Promise)
], StudentsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPERADMIN, client_1.Role.ADMIN),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Talaba ochirildi' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Ruxsat berilmagan' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Kirish taqiqlangan' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Talaba topilmadi' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], StudentsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/upload-photo'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.SUPERADMIN, client_1.Role.ADMIN, client_1.Role.STUDENT),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads/students',
            filename: (req, file, cb) => {
                const randomName = Array(32)
                    .fill(null)
                    .map(() => Math.round(Math.random() * 16).toString(16))
                    .join('');
                cb(null, `${randomName}${(0, path_1.extname)(file.originalname)}`);
            },
        }),
        fileFilter: (req, file, cb) => {
            if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
                return cb(new common_1.BadRequestException('Faqat rasm fayllari qabul qilinadi (jpg, jpeg, png, gif)'), false);
            }
            cb(null, true);
        },
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Rasm muvaffaqiyatli yuklandi' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Notogri fayl' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Ruxsat berilmagan' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], StudentsController.prototype, "uploadPhoto", null);
exports.StudentsController = StudentsController = __decorate([
    (0, swagger_1.ApiTags)('Students'),
    (0, common_1.Controller)('students'),
    __metadata("design:paramtypes", [students_service_1.StudentsService])
], StudentsController);
//# sourceMappingURL=students.controller.js.map