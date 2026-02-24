"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieSubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const client_1 = require("@prisma/client");
let MovieSubscriptionService = class MovieSubscriptionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPlans() {
        const plans = await this.prisma.subscriptionPlan.findMany({
            where: { is_active: true },
            orderBy: { price: 'asc' },
        });
        return {
            success: true,
            data: plans,
        };
    }
    async purchase(userId, dto) {
        const plan = await this.prisma.subscriptionPlan.findUnique({
            where: { id: dto.plan_id },
        });
        if (!plan || !plan.is_active) {
            throw new common_1.NotFoundException('Obuna rejasi topilmadi');
        }
        const startDate = new Date();
        const endDate = plan.duration_days > 0
            ? new Date(startDate.getTime() + plan.duration_days * 24 * 60 * 60 * 1000)
            : null;
        const result = await this.prisma.$transaction(async (tx) => {
            const subscription = await tx.userSubscription.create({
                data: {
                    user_id: userId,
                    plan_id: plan.id,
                    start_date: startDate,
                    end_date: endDate,
                    auto_renew: dto.auto_renew,
                    status: client_1.SubscriptionStatus.active,
                },
                include: {
                    plan: true,
                },
            });
            const payment = await tx.payment.create({
                data: {
                    user_subscription_id: subscription.id,
                    amount: plan.price,
                    payment_method: dto.payment_method,
                    payment_details: dto.payment_details ?? {},
                    status: client_1.PaymentStatus.completed,
                    external_transaction_id: `txn_${Date.now()}`,
                },
            });
            return { subscription, payment };
        });
        return {
            success: true,
            message: 'Obuna muvaffaqiyatli sotib olindi',
            data: {
                subscription: {
                    id: result.subscription.id,
                    plan: {
                        id: result.subscription.plan.id,
                        name: result.subscription.plan.name,
                    },
                    start_date: result.subscription.start_date,
                    end_date: result.subscription.end_date,
                    status: result.subscription.status,
                    auto_renew: result.subscription.auto_renew,
                },
                payment: {
                    id: result.payment.id,
                    amount: result.payment.amount,
                    status: result.payment.status,
                    external_transaction_id: result.payment.external_transaction_id,
                    payment_method: result.payment.payment_method,
                },
            },
        };
    }
};
exports.MovieSubscriptionService = MovieSubscriptionService;
exports.MovieSubscriptionService = MovieSubscriptionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MovieSubscriptionService);
//# sourceMappingURL=movie-subscription.service.js.map