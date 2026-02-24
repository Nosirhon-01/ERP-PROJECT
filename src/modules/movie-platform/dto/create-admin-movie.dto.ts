import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';
import { MovieSubscriptionType } from '@prisma/client';

export class CreateAdminMovieDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsInt()
  release_year: number;

  @IsInt()
  duration_minutes: number;

  @IsOptional()
  @IsString()
  poster_url?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  rating?: number;

  @IsEnum(MovieSubscriptionType)
  subscription_type: MovieSubscriptionType;

  @IsArray()
  @IsUUID('4', { each: true })
  category_ids: string[];
}
