import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';

enum CourseLevel {
  beginner = 'beginner',
  intermediate = 'intermediate',
  advanced = 'advanced',
}

export class UpdateCourseDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsNumber()
  @IsOptional()
  duration_month?: number;

  @IsNumber()
  @IsOptional()
  duration_hours?: number;

  @IsEnum(CourseLevel)
  @IsOptional()
  level?: CourseLevel;
}
