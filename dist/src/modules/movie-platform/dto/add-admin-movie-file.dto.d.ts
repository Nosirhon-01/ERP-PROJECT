import { MovieFileQuality } from '@prisma/client';
export declare class AddAdminMovieFileDto {
    file_url: string;
    quality: MovieFileQuality;
    language?: string;
    size_mb?: number;
}
