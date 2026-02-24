import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../guard/jwt.guard';
import { RolesGuard } from '../../guard/role.guard';
import { Roles } from '../../guard/roles.decorator';
import { MovieAdminService } from './movie-admin.service';
import { AdminMoviesQueryDto } from './dto/admin-movies-query.dto';
import { CreateAdminMovieDto } from './dto/create-admin-movie.dto';
import { UpdateAdminMovieDto } from './dto/update-admin-movie.dto';
import { AddAdminMovieFileDto } from './dto/add-admin-movie-file.dto';

@Controller('api/admin/movies')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin', 'superadmin')
export class MovieAdminController {
  constructor(private readonly movieAdminService: MovieAdminService) {}

  @Get()
  getAdminMovies(@Query() query: AdminMoviesQueryDto) {
    return this.movieAdminService.getAdminMovies(query);
  }

  @Post()
  createMovie(
    @Req() req: Request & { user: { id: string } },
    @Body() dto: CreateAdminMovieDto,
  ) {
    return this.movieAdminService.createMovie(req.user.id, dto);
  }

  @Put(':movie_id')
  updateMovie(
    @Param('movie_id') movieId: string,
    @Body() dto: UpdateAdminMovieDto,
  ) {
    return this.movieAdminService.updateMovie(movieId, dto);
  }

  @Delete(':movie_id')
  deleteMovie(@Param('movie_id') movieId: string) {
    return this.movieAdminService.deleteMovie(movieId);
  }

  @Post(':movie_id/files')
  addMovieFile(
    @Param('movie_id') movieId: string,
    @Body() dto: AddAdminMovieFileDto,
  ) {
    return this.movieAdminService.addMovieFile(movieId, dto);
  }
}
