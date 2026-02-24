import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { UpdateMovieProfileDto } from './dto/update-movie-profile.dto';

@Injectable()
export class MovieProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.movieUser.findUnique({
      where: { id: userId },
      include: { profile: true },
    });

    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }

    return {
      success: true,
      data: {
        user_id: user.id,
        full_name: user.profile?.full_name ?? null,
        phone: user.profile?.phone ?? null,
        country: user.profile?.country ?? null,
        created_at: user.profile?.created_at ?? user.created_at,
        avatar_url: user.avatar_url ?? null,
      },
    };
  }

  async updateProfile(userId: string, dto: UpdateMovieProfileDto) {
    const user = await this.prisma.movieUser.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }

    if (dto.avatar_url !== undefined) {
      await this.prisma.movieUser.update({
        where: { id: userId },
        data: { avatar_url: dto.avatar_url },
      });
    }

    const profile = await this.prisma.movieProfile.upsert({
      where: { user_id: userId },
      create: {
        user_id: userId,
        full_name: dto.full_name,
        phone: dto.phone,
        country: dto.country,
      },
      update: {
        full_name: dto.full_name,
        phone: dto.phone,
        country: dto.country,
      },
    });

    return {
      success: true,
      message: 'Profil muvaffaqiyatli yangilandi',
      data: {
        user_id: userId,
        full_name: profile.full_name,
        phone: profile.phone,
        country: profile.country,
        updated_at: profile.updated_at,
      },
    };
  }
}
