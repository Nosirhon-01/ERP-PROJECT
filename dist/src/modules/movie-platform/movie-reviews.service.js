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
exports.MovieReviewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let MovieReviewsService = class MovieReviewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async addReview(userId, movieId, dto) {
        const movie = await this.prisma.movie.findUnique({ where: { id: movieId } });
        if (!movie) {
            throw new common_1.NotFoundException('Kino topilmadi');
        }
        const user = await this.prisma.movieUser.findUnique({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('Foydalanuvchi topilmadi');
        }
        const existing = await this.prisma.review.findFirst({
            where: {
                user_id: userId,
                movie_id: movieId,
            },
        });
        const review = existing
            ? await this.prisma.review.update({
                where: { id: existing.id },
                data: {
                    rating: dto.rating,
                    comment: dto.comment,
                },
            })
            : await this.prisma.review.create({
                data: {
                    user_id: userId,
                    movie_id: movieId,
                    rating: dto.rating,
                    comment: dto.comment,
                },
            });
        return {
            success: true,
            message: "Sharh muvaffaqiyatli qo'shildi",
            data: {
                id: review.id,
                user: {
                    id: user.id,
                    username: user.username,
                },
                movie_id: review.movie_id,
                rating: review.rating,
                comment: review.comment,
                created_at: review.created_at,
            },
        };
    }
    async deleteReview(userId, role, movieId, reviewId) {
        const review = await this.prisma.review.findUnique({ where: { id: reviewId } });
        if (!review || review.movie_id !== movieId) {
            throw new common_1.NotFoundException('Sharh topilmadi');
        }
        if (review.user_id !== userId && role !== 'admin' && role !== 'superadmin') {
            throw new common_1.ForbiddenException("Bu sharhni o'chira olmaysiz");
        }
        await this.prisma.review.delete({ where: { id: reviewId } });
        return {
            success: true,
            message: "Sharh muvaffaqiyatli o'chirildi",
        };
    }
};
exports.MovieReviewsService = MovieReviewsService;
exports.MovieReviewsService = MovieReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MovieReviewsService);
//# sourceMappingURL=movie-reviews.service.js.map