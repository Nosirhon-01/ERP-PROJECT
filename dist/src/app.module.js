"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const teachers_module_1 = require("./modules/teachers/teachers.module");
const students_module_1 = require("./modules/students/students.module");
const rooms_module_1 = require("./modules/rooms/rooms.module");
const courses_module_1 = require("./modules/courses/courses.module");
const search_module_1 = require("./modules/search/search.module");
const groups_module_1 = require("./modules/groups/groups.module");
const prisma_module_1 = require("../prisma/prisma.module");
const app_controller_1 = require("./app.controller");
const lessons_module_1 = require("./modules/lessons/lessons.module");
const attendance_module_1 = require("./modules/attendance/attendance.module");
const homework_module_1 = require("./modules/homework/homework.module");
const homework_answer_student_module_1 = require("./modules/homework-answer-student/homework-answer-student.module");
const movie_platform_module_1 = require("./modules/movie-platform/movie-platform.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            teachers_module_1.TeachersModule,
            students_module_1.StudentsModule,
            rooms_module_1.RoomsModule,
            courses_module_1.CoursesModule,
            search_module_1.SearchModule,
            groups_module_1.GroupsModule,
            lessons_module_1.LessonsModule,
            attendance_module_1.AttendanceModule,
            homework_module_1.HomeworkModule,
            homework_answer_student_module_1.HomeworkAnswerStudentModule,
            movie_platform_module_1.MoviePlatformModule,
        ],
        controllers: [app_controller_1.AppController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map