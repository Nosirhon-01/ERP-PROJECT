import { IsString, IsNotEmpty, IsNumber, IsEnum } from 'class-validator';

enum CourseLevel {
  beginner = 'beginner',
  intermediate = 'intermediate',
  advanced = 'advanced',
}

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  description?: string;

  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsNumber()
  @IsNotEmpty()
  duration_month: number;

  @IsNumber()
  @IsNotEmpty()
  duration_hours: number;

  @IsEnum(CourseLevel)
  @IsNotEmpty()
  level: CourseLevel;
}
