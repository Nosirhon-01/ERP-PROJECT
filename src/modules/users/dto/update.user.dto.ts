import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto, UserRole, UserStatus } from './create.user.dto';
import { IsOptional, IsString, MinLength, IsEnum } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  
  @IsString()
  @MinLength(6)
  @IsOptional()
  password?: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;

  @IsEnum(UserStatus)
  @IsOptional()
  status?: UserStatus;
}