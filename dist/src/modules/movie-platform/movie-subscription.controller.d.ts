import type { Request } from 'express';
import { MovieSubscriptionService } from './movie-subscription.service';
import { PurchaseSubscriptionDto } from './dto/purchase-subscription.dto';
export declare class MovieSubscriptionController {
    private readonly movieSubscriptionService;
    constructor(movieSubscriptionService: MovieSubscriptionService);
    getPlans(): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            duration_days: number;
            features: import("@prisma/client/runtime/library").JsonValue;
            is_active: boolean;
            created_at: Date;
        }[];
    }>;
    purchase(req: Request & {
        user: {
            id: string;
        };
    }, dto: PurchaseSubscriptionDto): Promise<{
        success: boolean;
        message: string;
        data: {
            subscription: {
                id: string;
                plan: {
                    id: string;
                    name: string;
                };
                start_date: Date;
                end_date: Date | null;
                status: import(".prisma/client").$Enums.SubscriptionStatus;
                auto_renew: boolean;
            };
            payment: {
                id: string;
                amount: import("@prisma/client/runtime/library").Decimal;
                status: import(".prisma/client").$Enums.PaymentStatus;
                external_transaction_id: string | null;
                payment_method: import(".prisma/client").$Enums.PaymentMethod;
            };
        };
    }>;
}
