import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { PrismaModule } from '../../../prisma/prisma.module';
import { JwtStrategy } from '../../guard/jwt.guard';
import { MovieAuthController } from './movie-auth.controller';
import { MovieAuthService } from './movie-auth.service';
import { MovieProfileController } from './movie-profile.controller';
import { MovieProfileService } from './movie-profile.service';
import { MovieSubscriptionController } from './movie-subscription.controller';
import { MovieSubscriptionService } from './movie-subscription.service';
import { MovieMoviesController } from './movie-movies.controller';
import { MovieMoviesService } from './movie-movies.service';
import { MovieFavoritesController } from './movie-favorites.controller';
import { MovieFavoritesService } from './movie-favorites.service';
import { MovieReviewsController } from './movie-reviews.controller';
import { MovieReviewsService } from './movie-reviews.service';
import { MovieAdminController } from './movie-admin.controller';
import { MovieAdminService } from './movie-admin.service';

@Module({
  imports: [
    PrismaModule,
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET') || 'shaftoli',
        signOptions: { expiresIn: '7d' },
      }),
    }),
  ],
  controllers: [
    MovieAuthController,
    MovieProfileController,
    MovieSubscriptionController,
    MovieMoviesController,
    MovieFavoritesController,
    MovieReviewsController,
    MovieAdminController,
  ],
  providers: [
    JwtStrategy,
    MovieAuthService,
    MovieProfileService,
    MovieSubscriptionService,
    MovieMoviesService,
    MovieFavoritesService,
    MovieReviewsService,
    MovieAdminService,
  ],
})
export class MoviePlatformModule {}
