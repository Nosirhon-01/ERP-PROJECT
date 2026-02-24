import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { MovieAuthService } from './movie-auth.service';
import { RegisterMovieUserDto } from './dto/register-movie-user.dto';
import { LoginMovieUserDto } from './dto/login-movie-user.dto';

@Controller('api/auth')
export class MovieAuthController {
  constructor(private readonly movieAuthService: MovieAuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterMovieUserDto) {
    return this.movieAuthService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginMovieUserDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.movieAuthService.login(dto);
    res.cookie('auth_token', result.token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return result.payload;
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('auth_token');
    return {
      success: true,
      message: 'Muvaffaqiyatli tizimdan chiqildi',
    };
  }
}
