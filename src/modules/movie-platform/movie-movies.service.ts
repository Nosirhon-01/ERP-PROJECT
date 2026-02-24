import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { MovieSubscriptionType, SubscriptionStatus } from '@prisma/client';
import { MoviesQueryDto } from './dto/movies-query.dto';

@Injectable()
export class MovieMoviesService {
  constructor(private readonly prisma: PrismaService) {}

  async getMovies(query: MoviesQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query.search) {
      where.title = { contains: query.search, mode: 'insensitive' };
    }
    if (query.subscription_type) {
      where.subscription_type = query.subscription_type;
    }
    if (query.category) {
      where.movie_categories = {
        some: {
          category: {
            slug: query.category,
          },
        },
      };
    }

    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        where,
        skip,
        take: limit,
        orderBy: { created_at: 'desc' },
        include: {
          movie_categories: {
            include: {
              category: true,
            },
          },
        },
      }),
      this.prisma.movie.count({ where }),
    ]);

    return {
      success: true,
      data: {
        movies: movies.map((movie) => ({
          id: movie.id,
          title: movie.title,
          slug: movie.slug,
          poster_url: movie.poster_url,
          release_year: movie.release_year,
          rating: movie.rating,
          subscription_type: movie.subscription_type,
          categories: movie.movie_categories.map((c) => c.category.name),
        })),
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
      },
    };
  }

  async getMovieBySlug(userId: string, slug: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { slug },
      include: {
        movie_categories: {
          include: {
            category: true,
          },
        },
        files: true,
        reviews: true,
      },
    });

    if (!movie) {
      throw new NotFoundException('Kino topilmadi');
    }

    if (movie.subscription_type === MovieSubscriptionType.premium) {
      const hasPremium = await this.prisma.userSubscription.findFirst({
        where: {
          user_id: userId,
          status: SubscriptionStatus.active,
          OR: [{ end_date: null }, { end_date: { gte: new Date() } }],
        },
      });
      if (!hasPremium) {
        throw new ForbiddenException("Bu kino uchun premium obuna kerak");
      }
    }

    await this.prisma.movie.update({
      where: { id: movie.id },
      data: { view_count: { increment: 1 } },
    });

    const favorite = await this.prisma.favorite.findFirst({
      where: {
        user_id: userId,
        movie_id: movie.id,
      },
    });

    const avgRating =
      movie.reviews.length > 0
        ? movie.reviews.reduce((sum, r) => sum + r.rating, 0) /
          movie.reviews.length
        : 0;

    return {
      success: true,
      data: {
        id: movie.id,
        title: movie.title,
        slug: movie.slug,
        description: movie.description,
        release_year: movie.release_year,
        duration_minutes: movie.duration_minutes,
        poster_url: movie.poster_url,
        rating: movie.rating,
        subscription_type: movie.subscription_type,
        view_count: movie.view_count + 1,
        is_favorite: !!favorite,
        categories: movie.movie_categories.map((c) => c.category.name),
        files: movie.files.map((f) => ({
          quality: this.mapQuality(f.quality),
          language: f.language,
          size_mb: f.size_mb,
        })),
        reviews: {
          average_rating: Number(avgRating.toFixed(1)),
          count: movie.reviews.length,
        },
      },
    };
  }

  private mapQuality(quality: string) {
    if (quality === 'Q4K') {
      return '4K';
    }
    return quality.replace('Q', '').replace('P', 'p');
  }
}
