import { IsInt, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttendanceDto {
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
  student_id: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  isPresent: boolean;
}
