import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { StudentsModule } from './modules/students/students.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { CoursesModule } from './modules/courses/courses.module';
import { SearchModule } from './modules/search/search.module';
import { GroupsModule } from './modules/groups/groups.module';
import { PrismaModule } from '../prisma/prisma.module';
import { AppController } from './app.controller';
import { LessonsModule } from './modules/lessons/lessons.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { HomeworkModule } from './modules/homework/homework.module';
import { HomeworkAnswerStudentModule } from './modules/homework-answer-student/homework-answer-student.module';
import { MoviePlatformModule } from './modules/movie-platform/movie-platform.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,         
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    TeachersModule,
    StudentsModule,
    RoomsModule,
    CoursesModule,
    SearchModule,
    GroupsModule,
    LessonsModule,
    AttendanceModule,
    HomeworkModule,
    HomeworkAnswerStudentModule,
    MoviePlatformModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
