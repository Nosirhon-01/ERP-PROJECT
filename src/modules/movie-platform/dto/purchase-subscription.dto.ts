import {
  IsBoolean,
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { PaymentMethod } from '@prisma/client';

export class PurchaseSubscriptionDto {
  @IsUUID()
  plan_id: string;

  @IsEnum(PaymentMethod)
  payment_method: PaymentMethod;

  @IsBoolean()
  auto_renew: boolean;

  @IsOptional()
  @IsObject()
  payment_details?: Record<string, any>;
}
