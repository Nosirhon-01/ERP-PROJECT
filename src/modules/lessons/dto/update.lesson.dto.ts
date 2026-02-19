import { IsInt, IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

enum Status {
  active = 'active',
  inactive = 'inactive',
  freeze = 'freeze',
}

export class UpdateLessonDto {
  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  group_id?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  teacher_id?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  user_id?: number;

  @ApiProperty({ example: 'JavaScript Basics', required: false })
  @IsOptional()
  @IsString()
  topic?: string;

  @ApiProperty({ example: 'Introduction to JavaScript', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: Status, required: false })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}
