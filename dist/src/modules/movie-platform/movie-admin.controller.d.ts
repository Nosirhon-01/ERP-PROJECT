import type { Request } from 'express';
import { MovieAdminService } from './movie-admin.service';
import { AdminMoviesQueryDto } from './dto/admin-movies-query.dto';
import { CreateAdminMovieDto } from './dto/create-admin-movie.dto';
import { UpdateAdminMovieDto } from './dto/update-admin-movie.dto';
import { AddAdminMovieFileDto } from './dto/add-admin-movie-file.dto';
export declare class MovieAdminController {
    private readonly movieAdminService;
    constructor(movieAdminService: MovieAdminService);
    getAdminMovies(query: AdminMoviesQueryDto): Promise<{
        success: boolean;
        data: {
            movies: {
                id: string;
                title: string;
                slug: string;
                release_year: number;
                subscription_type: import(".prisma/client").$Enums.MovieSubscriptionType;
                view_count: number;
                review_count: number;
                created_at: Date;
                created_by: string;
            }[];
            total: number;
        };
    }>;
    createMovie(req: Request & {
        user: {
            id: string;
        };
    }, dto: CreateAdminMovieDto): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string;
            title: string;
            slug: string;
            created_at: Date;
        };
    }>;
    updateMovie(movieId: string, dto: UpdateAdminMovieDto): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string | undefined;
            title: string | undefined;
            updated_at: Date;
        };
    }>;
    deleteMovie(movieId: string): Promise<{
        success: boolean;
        message: string;
    }>;
    addMovieFile(movieId: string, dto: AddAdminMovieFileDto): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string;
            movie_id: string;
            quality: string;
            language: string;
            size_mb: number | null;
            file_url: string;
        };
    }>;
}
