import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SearchService } from './search.service';
import { PaginationDto } from '../../dto/pagination.dto';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('rooms/:id/students')
  @ApiOperation({ summary: 'Get all students in a room' })
  @ApiResponse({ status: 200, description: 'Room with list of all students' })
  async getStudentsByRoomId(
    @Param('id', ParseIntPipe) roomId: number,
    @Query() pagination: PaginationDto,
  ) {
    return await this.searchService.getStudentsByRoomId(roomId, pagination);
  }
}
