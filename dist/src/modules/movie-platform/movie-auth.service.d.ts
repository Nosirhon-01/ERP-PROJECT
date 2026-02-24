import { PrismaService } from '../../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterMovieUserDto } from './dto/register-movie-user.dto';
import { LoginMovieUserDto } from './dto/login-movie-user.dto';
export declare class MovieAuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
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
    login(dto: LoginMovieUserDto): Promise<{
        token: string;
        payload: {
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
        };
    }>;
}
