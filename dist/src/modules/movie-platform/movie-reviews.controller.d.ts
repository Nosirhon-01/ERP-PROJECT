import type { Request } from 'express';
import { MovieReviewsService } from './movie-reviews.service';
import { CreateMovieReviewDto } from './dto/create-movie-review.dto';
export declare class MovieReviewsController {
    private readonly movieReviewsService;
    constructor(movieReviewsService: MovieReviewsService);
    addReview(req: Request & {
        user: {
            id: string;
        };
    }, movieId: string, dto: CreateMovieReviewDto): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string;
            user: {
                id: string;
                username: string;
            };
            movie_id: string;
            rating: number;
            comment: string | null;
            created_at: Date;
        };
    }>;
    deleteReview(req: Request & {
        user: {
            id: string;
            role: string;
        };
    }, movieId: string, reviewId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
