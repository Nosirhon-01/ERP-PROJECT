import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { MovieFileQuality } from '@prisma/client';

export class AddAdminMovieFileDto {
  @IsString()
  file_url: string;

  @IsEnum(MovieFileQuality)
  quality: MovieFileQuality;

  @IsOptional()
  @IsString()
  language?: string;

  @IsOptional()
  @IsInt()
  size_mb?: number;
}
