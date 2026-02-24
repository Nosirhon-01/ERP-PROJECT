import { PrismaService } from '../../../prisma/prisma.service';
import { MoviesQueryDto } from './dto/movies-query.dto';
export declare class MovieMoviesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getMovies(query: MoviesQueryDto): Promise<{
        success: boolean;
        data: {
            movies: {
                id: string;
                title: string;
                slug: string;
                poster_url: string | null;
                release_year: number;
                rating: import("@prisma/client/runtime/library").Decimal | null;
                subscription_type: import(".prisma/client").$Enums.MovieSubscriptionType;
                categories: string[];
            }[];
            pagination: {
                total: number;
                page: number;
                limit: number;
                pages: number;
            };
        };
    }>;
    getMovieBySlug(userId: string, slug: string): Promise<{
        success: boolean;
        data: {
            id: string;
            title: string;
            slug: string;
            description: string | null;
            release_year: number;
            duration_minutes: number;
            poster_url: string | null;
            rating: import("@prisma/client/runtime/library").Decimal | null;
            subscription_type: import(".prisma/client").$Enums.MovieSubscriptionType;
            view_count: number;
            is_favorite: boolean;
            categories: string[];
            files: {
                quality: string;
                language: string;
                size_mb: number | null;
            }[];
            reviews: {
                average_rating: number;
                count: number;
            };
        };
    }>;
    private mapQuality;
}
