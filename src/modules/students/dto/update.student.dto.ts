import { IsString, IsEmail, IsPhoneNumber, IsDateString, IsOptional, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStudentDto {
  @ApiProperty({ description: 'First name', example: 'Alice', required: false })
  @IsOptional()
  @IsString()
  first_name?: string;

  @ApiProperty({ description: 'Last name', example: 'Smith', required: false })
  @IsOptional()
  @IsString()
  last_name?: string;

  @ApiProperty({ description: 'Email address', example: 'alice@example.com', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ description: 'Phone number', example: '+998901234567', required: false })
  @IsOptional()
  @IsPhoneNumber()
  phone?: string;

  @ApiProperty({ description: 'Birth date (ISO string)', example: '2005-01-15', required: false })
  @IsOptional()
  @IsDateString()
  birth_date?: string;

  @ApiProperty({ description: 'Address', example: '456 Oak Avenue', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({
    description: 'Status',
    example: 'active',
    required: false,
    enum: ['active', 'inactive', 'freeze', 'graduated'],
  })
  @IsOptional()
  @IsString()
  status?: string;
}
