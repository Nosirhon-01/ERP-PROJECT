import { PrismaService } from '../../../prisma/prisma.service';
import { UpdateMovieProfileDto } from './dto/update-movie-profile.dto';
export declare class MovieProfileService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getProfile(userId: string): Promise<{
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
    updateProfile(userId: string, dto: UpdateMovieProfileDto): Promise<{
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
