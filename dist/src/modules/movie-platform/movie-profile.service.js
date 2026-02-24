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
exports.MovieProfileService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let MovieProfileService = class MovieProfileService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getProfile(userId) {
        const user = await this.prisma.movieUser.findUnique({
            where: { id: userId },
            include: { profile: true },
        });
        if (!user) {
            throw new common_1.NotFoundException('Foydalanuvchi topilmadi');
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
    async updateProfile(userId, dto) {
        const user = await this.prisma.movieUser.findUnique({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('Foydalanuvchi topilmadi');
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
};
exports.MovieProfileService = MovieProfileService;
exports.MovieProfileService = MovieProfileService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MovieProfileService);
//# sourceMappingURL=movie-profile.service.js.map