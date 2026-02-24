import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../guard/jwt.guard';
import { MovieSubscriptionService } from './movie-subscription.service';
import { PurchaseSubscriptionDto } from './dto/purchase-subscription.dto';

@Controller('api/subscription')
export class MovieSubscriptionController {
  constructor(
    private readonly movieSubscriptionService: MovieSubscriptionService,
  ) {}

  @Get('plans')
  getPlans() {
    return this.movieSubscriptionService.getPlans();
  }

  @Post('purchase')
  @UseGuards(JwtAuthGuard)
  purchase(
    @Req() req: Request & { user: { id: string } },
    @Body() dto: PurchaseSubscriptionDto,
  ) {
    return this.movieSubscriptionService.purchase(req.user.id, dto);
  }
}
