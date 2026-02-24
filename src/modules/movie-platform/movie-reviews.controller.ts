import {
  Body,
  Controller,
  Delete,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../guard/jwt.guard';
import { MovieReviewsService } from './movie-reviews.service';
import { CreateMovieReviewDto } from './dto/create-movie-review.dto';

@Controller('api/movies')
@UseGuards(JwtAuthGuard)
export class MovieReviewsController {
  constructor(private readonly movieReviewsService: MovieReviewsService) {}

  @Post(':movie_id/reviews')
  addReview(
    @Req() req: Request & { user: { id: string } },
    @Param('movie_id') movieId: string,
    @Body() dto: CreateMovieReviewDto,
  ) {
    return this.movieReviewsService.addReview(req.user.id, movieId, dto);
  }

  @Delete(':movie_id/reviews/:review_id')
  deleteReview(
    @Req() req: Request & { user: { id: string; role: string } },
    @Param('movie_id') movieId: string,
    @Param('review_id') reviewId: string,
  ) {
    return this.movieReviewsService.deleteReview(
      req.user.id,
      req.user.role,
      movieId,
      reviewId,
    );
  }
}
