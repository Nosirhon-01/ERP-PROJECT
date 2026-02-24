import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterMovieUserDto } from './dto/register-movie-user.dto';
import { LoginMovieUserDto } from './dto/login-movie-user.dto';
import { SubscriptionStatus } from '@prisma/client';

@Injectable()
export class MovieAuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterMovieUserDto) {
    const exists = await this.prisma.movieUser.findFirst({
      where: {
        OR: [{ username: dto.username }, { email: dto.email }],
      },
    });

    if (exists) {
      throw new ConflictException('Username yoki email band');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.movieUser.create({
      data: {
        username: dto.username,
        email: dto.email,
        password_hash: passwordHash,
      },
    });

    return {
      success: true,
      message: "Ro'yxatdan muvaffaqiyatli o'tdingiz",
      data: {
        user_id: user.id,
        username: user.username,
        role: user.role,
        created_at: user.created_at,
      },
    };
  }

  async login(dto: LoginMovieUserDto) {
    const user = await this.prisma.movieUser.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }

    const isValid = await bcrypt.compare(dto.password, user.password_hash);
    if (!isValid) {
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }

    const activeSubscription = await this.prisma.userSubscription.findFirst({
      where: {
        user_id: user.id,
        status: SubscriptionStatus.active,
        OR: [{ end_date: null }, { end_date: { gte: new Date() } }],
      },
      include: {
        plan: true,
      },
      orderBy: {
        start_date: 'desc',
      },
    });

    const token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      payload: {
        success: true,
        message: 'Muvaffaqiyatli kirildi',
        data: {
          user_id: user.id,
          username: user.username,
          role: user.role,
          subscription: activeSubscription
            ? {
                plan_name: activeSubscription.plan.name,
                expires_at: activeSubscription.end_date,
              }
            : {
                plan_name: 'Free',
                expires_at: null,
              },
        },
      },
    };
  }
}
