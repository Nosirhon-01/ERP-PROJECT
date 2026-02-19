import { IsInt, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateHomeworkDto {
  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  teacher_id?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  user_id?: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  lesson_id: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  group_id: number;

  @ApiProperty({ example: 'JavaScript Assignment' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'homework.pdf', required: false })
  @IsOptional()
  @IsString()
  file?: string;
}
