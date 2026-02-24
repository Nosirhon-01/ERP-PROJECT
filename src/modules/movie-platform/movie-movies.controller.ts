import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../guard/jwt.guard';
import { MoviesQueryDto } from './dto/movies-query.dto';
import { MovieMoviesService } from './movie-movies.service';

@Controller('api/movies')
export class MovieMoviesController {
  constructor(private readonly movieMoviesService: MovieMoviesService) {}

  @Get()
  getMovies(@Query() query: MoviesQueryDto) {
    return this.movieMoviesService.getMovies(query);
  }

  @Get(':slug')
  @UseGuards(JwtAuthGuard)
  getMovieBySlug(
    @Req() req: Request & { user: { id: string } },
    @Param('slug') slug: string,
  ) {
    return this.movieMoviesService.getMovieBySlug(req.user.id, slug);
  }
}
