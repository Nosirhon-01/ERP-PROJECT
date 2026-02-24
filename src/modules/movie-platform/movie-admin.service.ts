import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { AdminMoviesQueryDto } from './dto/admin-movies-query.dto';
import { CreateAdminMovieDto } from './dto/create-admin-movie.dto';
import { UpdateAdminMovieDto } from './dto/update-admin-movie.dto';
import { AddAdminMovieFileDto } from './dto/add-admin-movie-file.dto';

@Injectable()
export class MovieAdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getAdminMovies(query: AdminMoviesQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        skip,
        take: limit,
        orderBy: { created_at: 'desc' },
        include: {
          creator: true,
          _count: {
            select: {
              reviews: true,
            },
          },
        },
      }),
      this.prisma.movie.count(),
    ]);

    return {
      success: true,
      data: {
        movies: movies.map((movie) => ({
          id: movie.id,
          title: movie.title,
          slug: movie.slug,
          release_year: movie.release_year,
          subscription_type: movie.subscription_type,
          view_count: movie.view_count,
          review_count: movie._count.reviews,
          created_at: movie.created_at,
          created_by: movie.creator.username,
        })),
        total,
      },
    };
  }

  async createMovie(userId: string, dto: CreateAdminMovieDto) {
    const slug = await this.makeUniqueSlug(dto.slug || this.slugify(dto.title));
    const movie = await this.prisma.movie.create({
      data: {
        title: dto.title,
        slug,
        description: dto.description,
        release_year: dto.release_year,
        duration_minutes: dto.duration_minutes,
        poster_url: dto.poster_url,
        rating: dto.rating,
        subscription_type: dto.subscription_type,
        created_by: userId,
        movie_categories: {
          create: dto.category_ids.map((categoryId) => ({
            category_id: categoryId,
          })),
        },
      },
    });

    return {
      success: true,
      message: "Yangi kino muvaffaqiyatli qo'shildi",
      data: {
        id: movie.id,
        title: movie.title,
        slug: movie.slug,
        created_at: movie.created_at,
      },
    };
  }

  async updateMovie(movieId: string, dto: UpdateAdminMovieDto) {
    const exists = await this.prisma.movie.findUnique({ where: { id: movieId } });
    if (!exists) {
      throw new NotFoundException('Kino topilmadi');
    }

    let slug = dto.slug;
    if (dto.title && !dto.slug) {
      slug = await this.makeUniqueSlug(this.slugify(dto.title), movieId);
    }
    if (dto.slug) {
      slug = await this.makeUniqueSlug(dto.slug, movieId);
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.movie.update({
        where: { id: movieId },
        data: {
          title: dto.title,
          slug,
          description: dto.description,
          release_year: dto.release_year,
          duration_minutes: dto.duration_minutes,
          poster_url: dto.poster_url,
          rating: dto.rating,
          subscription_type: dto.subscription_type,
        },
      });

      if (dto.category_ids) {
        await tx.movieCategory.deleteMany({
          where: { movie_id: movieId },
        });
        await tx.movieCategory.createMany({
          data: dto.category_ids.map((categoryId) => ({
            movie_id: movieId,
            category_id: categoryId,
          })),
          skipDuplicates: true,
        });
      }
    });

    const updated = await this.prisma.movie.findUnique({ where: { id: movieId } });

    return {
      success: true,
      message: 'Kino muvaffaqiyatli yangilandi',
      data: {
        id: updated?.id,
        title: updated?.title,
        updated_at: new Date(),
      },
    };
  }

  async deleteMovie(movieId: string) {
    const exists = await this.prisma.movie.findUnique({ where: { id: movieId } });
    if (!exists) {
      throw new NotFoundException('Kino topilmadi');
    }
    await this.prisma.movie.delete({ where: { id: movieId } });
    return {
      success: true,
      message: "Kino muvaffaqiyatli o'chirildi",
    };
  }

  async addMovieFile(movieId: string, dto: AddAdminMovieFileDto) {
    const movie = await this.prisma.movie.findUnique({ where: { id: movieId } });
    if (!movie) {
      throw new NotFoundException('Kino topilmadi');
    }

    const file = await this.prisma.movieFile.create({
      data: {
        movie_id: movieId,
        file_url: dto.file_url,
        quality: dto.quality,
        language: dto.language ?? 'uz',
        size_mb: dto.size_mb,
      },
    });

    return {
      success: true,
      message: 'Kino fayli muvaffaqiyatli yuklandi',
      data: {
        id: file.id,
        movie_id: file.movie_id,
        quality: this.mapQuality(file.quality),
        language: file.language,
        size_mb: file.size_mb,
        file_url: file.file_url,
      },
    };
  }

  private slugify(input: string) {
    return input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  private async makeUniqueSlug(base: string, excludeId?: string) {
    let slug = base;
    let counter = 1;
    while (true) {
      const found = await this.prisma.movie.findFirst({
        where: {
          slug,
          ...(excludeId ? { NOT: { id: excludeId } } : {}),
        },
      });
      if (!found) {
        return slug;
      }
      slug = `${base}-${counter}`;
      counter += 1;
    }
  }

  private mapQuality(quality: string) {
    if (quality === 'Q4K') {
      return '4K';
    }
    return quality.replace('Q', '').replace('P', 'p');
  }
}
