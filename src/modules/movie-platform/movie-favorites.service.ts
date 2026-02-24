import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { AddFavoriteDto } from './dto/add-favorite.dto';

@Injectable()
export class MovieFavoritesService {
  constructor(private readonly prisma: PrismaService) {}

  async getFavorites(userId: string) {
    const favorites = await this.prisma.favorite.findMany({
      where: { user_id: userId },
      include: {
        movie: true,
      },
      orderBy: { created_at: 'desc' },
    });

    return {
      success: true,
      data: {
        movies: favorites.map((f) => ({
          id: f.movie.id,
          title: f.movie.title,
          slug: f.movie.slug,
          poster_url: f.movie.poster_url,
          release_year: f.movie.release_year,
          rating: f.movie.rating,
          subscription_type: f.movie.subscription_type,
        })),
        total: favorites.length,
      },
    };
  }

  async addFavorite(userId: string, dto: AddFavoriteDto) {
    const movie = await this.prisma.movie.findUnique({
      where: { id: dto.movie_id },
    });
    if (!movie) {
      throw new NotFoundException('Kino topilmadi');
    }

    const favorite = await this.prisma.favorite.upsert({
      where: {
        user_id_movie_id: {
          user_id: userId,
          movie_id: dto.movie_id,
        },
      },
      create: {
        user_id: userId,
        movie_id: dto.movie_id,
      },
      update: {},
    });

    return {
      success: true,
      message: "Kino sevimlilar ro'yxatiga qo'shildi",
      data: {
        id: favorite.id,
        movie_id: favorite.movie_id,
        movie_title: movie.title,
        created_at: favorite.created_at,
      },
    };
  }

  async removeFavorite(userId: string, movieId: string) {
    await this.prisma.favorite.deleteMany({
      where: {
        user_id: userId,
        movie_id: movieId,
      },
    });

    return {
      success: true,
      message: "Kino sevimlilar ro'yxatidan o'chirildi",
    };
  }
}
