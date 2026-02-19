import { Module } from '@nestjs/common';
import { HomeworkAnswerStudentService } from './homework-answer-student.service';
import { HomeworkAnswerStudentController } from './homework-answer-student.controller';
import { PrismaModule } from '../../../prisma/prisma.module';

@Module({
  controllers: [HomeworkAnswerStudentController],
  providers: [HomeworkAnswerStudentService],
  imports: [PrismaModule],
})
export class HomeworkAnswerStudentModule {}
