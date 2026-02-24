import { PrismaService } from '../../../prisma/prisma.service';
import { PurchaseSubscriptionDto } from './dto/purchase-subscription.dto';
export declare class MovieSubscriptionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getPlans(): Promise<{
        success: boolean;
        data: {
            id: string;
            created_at: Date;
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            duration_days: number;
            features: import("@prisma/client/runtime/library").JsonValue;
            is_active: boolean;
        }[];
    }>;
    purchase(userId: string, dto: PurchaseSubscriptionDto): Promise<{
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
