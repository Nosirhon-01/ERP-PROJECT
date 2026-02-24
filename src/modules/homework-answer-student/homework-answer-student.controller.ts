import { Controller, Get, Post, Body, Put, Param, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HomeworkAnswerStudentService } from './homework-answer-student.service';
import { CreateHomeworkAnswerStudentDto } from './dto/create.homework-answer-student.dto';
import { UpdateHomeworkAnswerStudentDto } from './dto/update.homework-answer-student.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@ApiTags('homework-answer-student')
@Controller('homework-answer-student')
export class HomeworkAnswerStudentController {
  constructor(private readonly homeworkAnswerStudentService: HomeworkAnswerStudentService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new homework answer from student' })
  @ApiResponse({ status: 201, description: 'Homework answer created successfully' })
  async create(@Body() createHomeworkAnswerStudentDto: CreateHomeworkAnswerStudentDto) {
    return this.homeworkAnswerStudentService.create(createHomeworkAnswerStudentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all homework answers from students' })
  @ApiResponse({ status: 200, description: 'List of all homework answers' })
  async findAll(@Query() pagination: PaginationDto) {
    return this.homeworkAnswerStudentService.findAll(pagination);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get homework answer by ID' })
  @ApiResponse({ status: 200, description: 'Homework answer found' })
  async findOne(@Param('id') id: string) {
    return this.homeworkAnswerStudentService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a homework answer' })
  @ApiResponse({ status: 200, description: 'Homework answer updated successfully' })
  async update(@Param('id') id: string, @Body() updateHomeworkAnswerStudentDto: UpdateHomeworkAnswerStudentDto) {
    return this.homeworkAnswerStudentService.update(+id, updateHomeworkAnswerStudentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a homework answer' })
  @ApiResponse({ status: 200, description: 'Homework answer deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.homeworkAnswerStudentService.remove(+id);
  }
}
