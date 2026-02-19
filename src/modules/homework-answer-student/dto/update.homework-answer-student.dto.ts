import { IsInt, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateHomeworkAnswerStudentDto {
  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  student_id?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  homework_id?: number;

  @ApiProperty({ example: 'Homework Answer', required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 'answer.pdf', required: false })
  @IsOptional()
  @IsString()
  file?: string;
}
