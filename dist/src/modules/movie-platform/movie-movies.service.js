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
exports.MovieMoviesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const client_1 = require("@prisma/client");
let MovieMoviesService = class MovieMoviesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMovies(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const skip = (page - 1) * limit;
        const where = {};
        if (query.search) {
            where.title = { contains: query.search, mode: 'insensitive' };
        }
        if (query.subscription_type) {
            where.subscription_type = query.subscription_type;
        }
        if (query.category) {
            where.movie_categories = {
                some: {
                    category: {
                        slug: query.category,
                    },
                },
            };
        }
        const [movies, total] = await Promise.all([
            this.prisma.movie.findMany({
                where,
                skip,
                take: limit,
                orderBy: { created_at: 'desc' },
                include: {
                    movie_categories: {
                        include: {
                            category: true,
                        },
                    },
                },
            }),
            this.prisma.movie.count({ where }),
        ]);
        return {
            success: true,
            data: {
                movies: movies.map((movie) => ({
                    id: movie.id,
                    title: movie.title,
                    slug: movie.slug,
                    poster_url: movie.poster_url,
                    release_year: movie.release_year,
                    rating: movie.rating,
                    subscription_type: movie.subscription_type,
                    categories: movie.movie_categories.map((c) => c.category.name),
                })),
                pagination: {
                    total,
                    page,
                    limit,
                    pages: Math.ceil(total / limit),
                },
            },
        };
    }
    async getMovieBySlug(userId, slug) {
        const movie = await this.prisma.movie.findUnique({
            where: { slug },
            include: {
                movie_categories: {
                    include: {
                        category: true,
                    },
                },
                files: true,
                reviews: true,
            },
        });
        if (!movie) {
            throw new common_1.NotFoundException('Kino topilmadi');
        }
        if (movie.subscription_type === client_1.MovieSubscriptionType.premium) {
            const hasPremium = await this.prisma.userSubscription.findFirst({
                where: {
                    user_id: userId,
                    status: client_1.SubscriptionStatus.active,
                    OR: [{ end_date: null }, { end_date: { gte: new Date() } }],
                },
            });
            if (!hasPremium) {
                throw new common_1.ForbiddenException("Bu kino uchun premium obuna kerak");
            }
        }
        await this.prisma.movie.update({
            where: { id: movie.id },
            data: { view_count: { increment: 1 } },
        });
        const favorite = await this.prisma.favorite.findFirst({
            where: {
                user_id: userId,
                movie_id: movie.id,
            },
        });
        const avgRating = movie.reviews.length > 0
            ? movie.reviews.reduce((sum, r) => sum + r.rating, 0) /
                movie.reviews.length
            : 0;
        return {
            success: true,
            data: {
                id: movie.id,
                title: movie.title,
                slug: movie.slug,
                description: movie.description,
                release_year: movie.release_year,
                duration_minutes: movie.duration_minutes,
                poster_url: movie.poster_url,
                rating: movie.rating,
                subscription_type: movie.subscription_type,
                view_count: movie.view_count + 1,
                is_favorite: !!favorite,
                categories: movie.movie_categories.map((c) => c.category.name),
                files: movie.files.map((f) => ({
                    quality: this.mapQuality(f.quality),
                    language: f.language,
                    size_mb: f.size_mb,
                })),
                reviews: {
                    average_rating: Number(avgRating.toFixed(1)),
                    count: movie.reviews.length,
                },
            },
        };
    }
    mapQuality(quality) {
        if (quality === 'Q4K') {
            return '4K';
        }
        return quality.replace('Q', '').replace('P', 'p');
    }
};
exports.MovieMoviesService = MovieMoviesService;
exports.MovieMoviesService = MovieMoviesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MovieMoviesService);
//# sourceMappingURL=movie-movies.service.js.map