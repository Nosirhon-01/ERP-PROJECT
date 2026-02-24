import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { PurchaseSubscriptionDto } from './dto/purchase-subscription.dto';
import { PaymentStatus, SubscriptionStatus } from '@prisma/client';

@Injectable()
export class MovieSubscriptionService {
  constructor(private readonly prisma: PrismaService) {}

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

  async purchase(userId: string, dto: PurchaseSubscriptionDto) {
    const plan = await this.prisma.subscriptionPlan.findUnique({
      where: { id: dto.plan_id },
    });

    if (!plan || !plan.is_active) {
      throw new NotFoundException('Obuna rejasi topilmadi');
    }

    const startDate = new Date();
    const endDate =
      plan.duration_days > 0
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
          status: SubscriptionStatus.active,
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
          status: PaymentStatus.completed,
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
}
