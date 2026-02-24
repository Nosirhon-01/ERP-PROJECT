import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  BadRequestException,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
  ApiQuery,
} from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create.student.dto';
import { UpdateStudentDto } from './dto/update.student.dto';
import { PaginationDto } from '../../dto/pagination.dto'; 

import { JwtAuthGuard } from '../../guard/jwt.guard';
import { RolesGuard } from '../../guard/role.guard';
import { Roles } from '../../guard/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Students')
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN, Role.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiResponse({ status: 201, description: 'Student muvaffaqiyatli yaratildi' })
  @ApiResponse({ status: 400, description: 'Notogri sorov' })
  @ApiResponse({ status: 401, description: 'Ruxsat berilmagan' })
  @ApiResponse({ status: 403, description: 'Kirish taqiqlangan' })
  async create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }


  @Get()
  @UseGuards(JwtAuthGuard)
  @Roles(Role.SUPERADMIN, Role.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiQuery({ name: 'skip', required: false, type: Number, description: 'Necha yozuv otkazib yuborish' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Necha yozuv qaytarish (default: 10)' })
  @ApiResponse({ status: 200, description: 'Talabalar ro‘yxati (pagination bilan)' })
  @ApiResponse({ status: 401, description: 'Ruxsat berilmagan' })
  async findAll(@Query() pagination: PaginationDto) {
    return this.studentsService.findAll(pagination);
  }


  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiResponse({ status: 200, description: 'Talaba malumotlari' })
  @ApiResponse({ status: 401, description: 'Ruxsat berilmagan' })
  @ApiResponse({ status: 404, description: 'Talaba topilmadi' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }


  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN, Role.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiResponse({ status: 200, description: 'Talaba malumotlari yangilandi' })
  @ApiResponse({ status: 400, description: 'Notogri sorov' })
  @ApiResponse({ status: 401, description: 'Ruxsat berilmagan' })
  @ApiResponse({ status: 403, description: 'Kirish taqiqlangan' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    return this.studentsService.update(id, updateStudentDto);
  }


  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN, Role.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiResponse({ status: 200, description: 'Talaba ochirildi' })
  @ApiResponse({ status: 401, description: 'Ruxsat berilmagan' })
  @ApiResponse({ status: 403, description: 'Kirish taqiqlangan' })
  @ApiResponse({ status: 404, description: 'Talaba topilmadi' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.remove(id);
  }


  @Post(':id/upload-photo')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN, Role.ADMIN, Role.STUDENT)
  @ApiBearerAuth('access-token')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/students',
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
          return cb(new BadRequestException('Faqat rasm fayllari qabul qilinadi (jpg, jpeg, png, gif)'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 }, 
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 200, description: 'Rasm muvaffaqiyatli yuklandi' })
  @ApiResponse({ status: 400, description: 'Notogri fayl' })
  @ApiResponse({ status: 401, description: 'Ruxsat berilmagan' })
  async uploadPhoto(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Fayl yuklanmadi');
    }
    return this.studentsService.updatePhoto(id, `/uploads/students/${file.filename}`);
  }
}