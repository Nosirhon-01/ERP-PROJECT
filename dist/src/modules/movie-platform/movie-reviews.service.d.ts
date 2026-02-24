import { PrismaService } from '../../../prisma/prisma.service';
import { CreateMovieReviewDto } from './dto/create-movie-review.dto';
export declare class MovieReviewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    addReview(userId: string, movieId: string, dto: CreateMovieReviewDto): Promise<{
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
    deleteReview(userId: string, role: string, movieId: string, reviewId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
