import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create.room.dto';
import { UpdateRoomDto } from './dto/update.room.dto';
import { PaginationDto } from '../../dto/pagination.dto';

@ApiTags('Rooms')
@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new room' })
  @ApiResponse({ status: 201, description: 'Room created successfully' })
  async create(@Body() createRoomDto: CreateRoomDto) {
    return await this.roomsService.create(createRoomDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all rooms' })
  @ApiResponse({ status: 200, description: 'List of all rooms' })
  async findAll(@Query() pagination: PaginationDto) {
    return await this.roomsService.findAll(pagination);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get room details by ID' })
  @ApiResponse({ status: 200, description: 'Room details with groups' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.roomsService.findOne(id);
  }

  @Get(':id/students')
  @ApiOperation({ summary: 'Get all students in a room' })
  @ApiResponse({ status: 200, description: 'List of students in the room' })
  async getStudentsByRoom(
    @Param('id', ParseIntPipe) id: number,
    @Query() pagination: PaginationDto,
  ) {
    return await this.roomsService.getStudentsByRoom(id, pagination);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update room information' })
  @ApiResponse({ status: 200, description: 'Room updated successfully' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoomDto: UpdateRoomDto,
  ) {
    return await this.roomsService.update(id, updateRoomDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deactivate room (soft delete)' })
  @ApiResponse({ status: 200, description: 'Room deactivated successfully' })
  async deactivate(@Param('id', ParseIntPipe) id: number) {
    return await this.roomsService.deactivate(id);
  }
}
