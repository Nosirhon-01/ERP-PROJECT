import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../guard/jwt.guard';
import { MovieFavoritesService } from './movie-favorites.service';
import { AddFavoriteDto } from './dto/add-favorite.dto';

@Controller('api/favorites')
@UseGuards(JwtAuthGuard)
export class MovieFavoritesController {
  constructor(private readonly movieFavoritesService: MovieFavoritesService) {}

  @Get()
  getFavorites(@Req() req: Request & { user: { id: string } }) {
    return this.movieFavoritesService.getFavorites(req.user.id);
  }

  @Post()
  addFavorite(
    @Req() req: Request & { user: { id: string } },
    @Body() dto: AddFavoriteDto,
  ) {
    return this.movieFavoritesService.addFavorite(req.user.id, dto);
  }

  @Delete(':movie_id')
  removeFavorite(
    @Req() req: Request & { user: { id: string } },
    @Param('movie_id') movieId: string,
  ) {
    return this.movieFavoritesService.removeFavorite(req.user.id, movieId);
  }
}
