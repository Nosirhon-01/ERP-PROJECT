import { IsInt, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLessonDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  group_id: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  teacher_id?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  user_id?: number;

  @ApiProperty({ example: 'JavaScript Basics' })
  @IsString()
  topic: string;

  @ApiProperty({ example: 'Introduction to JavaScript', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
