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
exports.HomeworkController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const homework_service_1 = require("./homework.service");
const create_homework_dto_1 = require("./dto/create.homework.dto");
const update_homework_dto_1 = require("./dto/update.homework.dto");
const pagination_dto_1 = require("../../dto/pagination.dto");
let HomeworkController = class HomeworkController {
    homeworkService;
    constructor(homeworkService) {
        this.homeworkService = homeworkService;
    }
    async create(createHomeworkDto) {
        return this.homeworkService.create(createHomeworkDto);
    }
    async findAll(pagination) {
        return this.homeworkService.findAll(pagination);
    }
    async findOne(id) {
        return this.homeworkService.findOne(+id);
    }
    async update(id, updateHomeworkDto) {
        return this.homeworkService.update(+id, updateHomeworkDto);
    }
    async remove(id) {
        return this.homeworkService.remove(+id);
    }
};
exports.HomeworkController = HomeworkController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new homework' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Homework created successfully' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_homework_dto_1.CreateHomeworkDto]),
    __metadata("design:returntype", Promise)
], HomeworkController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all homework' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of all homework' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationDto]),
    __metadata("design:returntype", Promise)
], HomeworkController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get homework by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Homework found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomeworkController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a homework' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Homework updated successfully' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_homework_dto_1.UpdateHomeworkDto]),
    __metadata("design:returntype", Promise)
], HomeworkController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a homework' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Homework deleted successfully' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HomeworkController.prototype, "remove", null);
exports.HomeworkController = HomeworkController = __decorate([
    (0, swagger_1.ApiTags)('homework'),
    (0, common_1.Controller)('homework'),
    __metadata("design:paramtypes", [homework_service_1.HomeworkService])
], HomeworkController);
//# sourceMappingURL=homework.controller.js.map