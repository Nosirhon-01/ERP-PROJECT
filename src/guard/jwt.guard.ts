import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    const cookieExtractor = (req: Request) => {
      const cookie = req?.headers?.cookie;
      if (!cookie) return null;
      const tokenPair = cookie
        .split(';')
        .map((part) => part.trim())
        .find((part) => part.startsWith('auth_token='));
      return tokenPair ? tokenPair.split('=')[1] : null;
    };

    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        cookieExtractor,
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'shaftoli',
    });
  }

  async validate(payload: any) {
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
