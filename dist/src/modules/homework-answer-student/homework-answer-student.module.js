"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeworkAnswerStudentModule = void 0;
const common_1 = require("@nestjs/common");
const homework_answer_student_service_1 = require("./homework-answer-student.service");
const homework_answer_student_controller_1 = require("./homework-answer-student.controller");
const prisma_module_1 = require("../../../prisma/prisma.module");
let HomeworkAnswerStudentModule = class HomeworkAnswerStudentModule {
};
exports.HomeworkAnswerStudentModule = HomeworkAnswerStudentModule;
exports.HomeworkAnswerStudentModule = HomeworkAnswerStudentModule = __decorate([
    (0, common_1.Module)({
        controllers: [homework_answer_student_controller_1.HomeworkAnswerStudentController],
        providers: [homework_answer_student_service_1.HomeworkAnswerStudentService],
        imports: [prisma_module_1.PrismaModule],
    })
], HomeworkAnswerStudentModule);
//# sourceMappingURL=homework-answer-student.module.js.map