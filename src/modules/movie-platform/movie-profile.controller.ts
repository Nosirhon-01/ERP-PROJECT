import { Body, Controller, Get, Put, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../guard/jwt.guard';
import { MovieProfileService } from './movie-profile.service';
import { UpdateMovieProfileDto } from './dto/update-movie-profile.dto';

@Controller('api/profile')
@UseGuards(JwtAuthGuard)
export class MovieProfileController {
  constructor(private readonly movieProfileService: MovieProfileService) {}

  @Get()
  getProfile(@Req() req: Request & { user: { id: string } }) {
    return this.movieProfileService.getProfile(req.user.id);
  }

  @Put()
  updateProfile(
    @Req() req: Request & { user: { id: string } },
    @Body() dto: UpdateMovieProfileDto,
  ) {
    return this.movieProfileService.updateProfile(req.user.id, dto);
  }
}
