import { IsString, IsEmail, IsPhoneNumber, IsDateString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStudentDto {
  @ApiProperty({ description: 'First name', example: 'Alice' })
  @IsString()
  first_name: string;

  @ApiProperty({ description: 'Last name', example: 'Smith' })
  @IsString()
  last_name: string;

  @ApiProperty({ description: 'Email address', example: 'alice@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Phone number', example: '+998901234567' })
  @IsPhoneNumber()
  phone: string;

  @ApiProperty({ description: 'Password', example: 'SecurePassword123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Birth date (ISO string)', example: '2005-01-15' })
  @IsDateString()
  birth_date: string;

  @ApiProperty({ description: 'Address', example: '456 Oak Avenue' })
  @IsString()
  address: string;
}
