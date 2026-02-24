import { PrismaService } from '../../../prisma/prisma.service';
import { AddFavoriteDto } from './dto/add-favorite.dto';
export declare class MovieFavoritesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getFavorites(userId: string): Promise<{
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
            }[];
            total: number;
        };
    }>;
    addFavorite(userId: string, dto: AddFavoriteDto): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string;
            movie_id: string;
            movie_title: string;
            created_at: Date;
        };
    }>;
    removeFavorite(userId: string, movieId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
