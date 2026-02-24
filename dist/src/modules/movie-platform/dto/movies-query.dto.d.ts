import { MovieSubscriptionType } from '@prisma/client';
export declare class MoviesQueryDto {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    subscription_type?: MovieSubscriptionType;
}
