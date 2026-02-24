import { IsString, IsOptional, IsEmail, IsPhoneNumber, IsDateString } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  first_name: string;

  @IsString()
  last_name: string;

  @IsEmail()
  email: string;

  @IsPhoneNumber('UZ')   
  phone: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsDateString()       
  birth_date?: string;  

  @IsOptional()
  @IsString()
  address?: string;
}