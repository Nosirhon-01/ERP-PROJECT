import type { Request } from 'express';
import { MovieProfileService } from './movie-profile.service';
import { UpdateMovieProfileDto } from './dto/update-movie-profile.dto';
export declare class MovieProfileController {
    private readonly movieProfileService;
    constructor(movieProfileService: MovieProfileService);
    getProfile(req: Request & {
        user: {
            id: string;
        };
    }): Promise<{
        success: boolean;
        data: {
            user_id: string;
            full_name: string | null;
            phone: string | null;
            country: string | null;
            created_at: Date;
            avatar_url: string | null;
        };
    }>;
    updateProfile(req: Request & {
        user: {
            id: string;
        };
    }, dto: UpdateMovieProfileDto): Promise<{
        success: boolean;
        message: string;
        data: {
            user_id: string;
            full_name: string | null;
            phone: string | null;
            country: string | null;
            updated_at: Date;
        };
    }>;
}
