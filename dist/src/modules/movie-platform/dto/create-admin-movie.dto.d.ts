import { MovieSubscriptionType } from '@prisma/client';
export declare class CreateAdminMovieDto {
    title: string;
    slug?: string;
    description?: string;
    release_year: number;
    duration_minutes: number;
    poster_url?: string;
    rating?: number;
    subscription_type: MovieSubscriptionType;
    category_ids: string[];
}
