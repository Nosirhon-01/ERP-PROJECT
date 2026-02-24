import { Controller, Get, Post, Body, Put, Param, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HomeworkService } from './homework.service';
import { CreateHomeworkDto } from './dto/create.homework.dto';
import { UpdateHomeworkDto } from './dto/update.homework.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@ApiTags('homework')
@Controller('homework')
export class HomeworkController {
  constructor(private readonly homeworkService: HomeworkService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new homework' })
  @ApiResponse({ status: 201, description: 'Homework created successfully' })
  async create(@Body() createHomeworkDto: CreateHomeworkDto) {
    return this.homeworkService.create(createHomeworkDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all homework' })
  @ApiResponse({ status: 200, description: 'List of all homework' })
  async findAll(@Query() pagination: PaginationDto) {
    return this.homeworkService.findAll(pagination);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get homework by ID' })
  @ApiResponse({ status: 200, description: 'Homework found' })
  async findOne(@Param('id') id: string) {
    return this.homeworkService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a homework' })
  @ApiResponse({ status: 200, description: 'Homework updated successfully' })
  async update(@Param('id') id: string, @Body() updateHomeworkDto: UpdateHomeworkDto) {
    return this.homeworkService.update(+id, updateHomeworkDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a homework' })
  @ApiResponse({ status: 200, description: 'Homework deleted successfully' })
  async remove(@Param('id') id: string) {
    return this.homeworkService.remove(+id);
  }
}
