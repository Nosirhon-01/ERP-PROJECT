import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateMovieReviewDto } from './dto/create-movie-review.dto';

@Injectable()
export class MovieReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async addReview(userId: string, movieId: string, dto: CreateMovieReviewDto) {
    const movie = await this.prisma.movie.findUnique({ where: { id: movieId } });
    if (!movie) {
      throw new NotFoundException('Kino topilmadi');
    }

    const user = await this.prisma.movieUser.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }

    const existing = await this.prisma.review.findFirst({
      where: {
        user_id: userId,
        movie_id: movieId,
      },
    });

    const review = existing
      ? await this.prisma.review.update({
          where: { id: existing.id },
          data: {
            rating: dto.rating,
            comment: dto.comment,
          },
        })
      : await this.prisma.review.create({
          data: {
            user_id: userId,
            movie_id: movieId,
            rating: dto.rating,
            comment: dto.comment,
          },
        });

    return {
      success: true,
      message: "Sharh muvaffaqiyatli qo'shildi",
      data: {
        id: review.id,
        user: {
          id: user.id,
          username: user.username,
        },
        movie_id: review.movie_id,
        rating: review.rating,
        comment: review.comment,
        created_at: review.created_at,
      },
    };
  }

  async deleteReview(
    userId: string,
    role: string,
    movieId: string,
    reviewId: string,
  ) {
    const review = await this.prisma.review.findUnique({ where: { id: reviewId } });
    if (!review || review.movie_id !== movieId) {
      throw new NotFoundException('Sharh topilmadi');
    }

    if (review.user_id !== userId && role !== 'admin' && role !== 'superadmin') {
      throw new ForbiddenException("Bu sharhni o'chira olmaysiz");
    }

    await this.prisma.review.delete({ where: { id: reviewId } });

    return {
      success: true,
      message: "Sharh muvaffaqiyatli o'chirildi",
    };
  }
}
