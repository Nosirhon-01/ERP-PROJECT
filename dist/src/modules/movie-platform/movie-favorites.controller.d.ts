import type { Request } from 'express';
import { MovieFavoritesService } from './movie-favorites.service';
import { AddFavoriteDto } from './dto/add-favorite.dto';
export declare class MovieFavoritesController {
    private readonly movieFavoritesService;
    constructor(movieFavoritesService: MovieFavoritesService);
    getFavorites(req: Request & {
        user: {
            id: string;
        };
    }): Promise<{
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
    addFavorite(req: Request & {
        user: {
            id: string;
        };
    }, dto: AddFavoriteDto): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string;
            movie_id: string;
            movie_title: string;
            created_at: Date;
        };
    }>;
    removeFavorite(req: Request & {
        user: {
            id: string;
        };
    }, movieId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
