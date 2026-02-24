import type { Response } from 'express';
import { MovieAuthService } from './movie-auth.service';
import { RegisterMovieUserDto } from './dto/register-movie-user.dto';
import { LoginMovieUserDto } from './dto/login-movie-user.dto';
export declare class MovieAuthController {
    private readonly movieAuthService;
    constructor(movieAuthService: MovieAuthService);
    register(dto: RegisterMovieUserDto): Promise<{
        success: boolean;
        message: string;
        data: {
            user_id: string;
            username: string;
            role: import(".prisma/client").$Enums.MovieUserRole;
            created_at: Date;
        };
    }>;
    login(dto: LoginMovieUserDto, res: Response): Promise<{
        success: boolean;
        message: string;
        data: {
            user_id: string;
            username: string;
            role: import(".prisma/client").$Enums.MovieUserRole;
            subscription: {
                plan_name: string;
                expires_at: Date | null;
            };
        };
    }>;
    logout(res: Response): {
        success: boolean;
        message: string;
    };
}
