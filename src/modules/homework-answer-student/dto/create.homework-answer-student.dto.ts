import { IsInt, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateHomeworkAnswerStudentDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  student_id: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  homework_id: number;

  @ApiProperty({ example: 'Homework Answer' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'answer.pdf', required: false })
  @IsOptional()
  @IsString()
  file?: string;
}
