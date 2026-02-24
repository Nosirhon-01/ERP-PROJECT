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
exports.MovieAdminService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let MovieAdminService = class MovieAdminService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAdminMovies(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const skip = (page - 1) * limit;
        const [movies, total] = await Promise.all([
            this.prisma.movie.findMany({
                skip,
                take: limit,
                orderBy: { created_at: 'desc' },
                include: {
                    creator: true,
                    _count: {
                        select: {
                            reviews: true,
                        },
                    },
                },
            }),
            this.prisma.movie.count(),
        ]);
        return {
            success: true,
            data: {
                movies: movies.map((movie) => ({
                    id: movie.id,
                    title: movie.title,
                    slug: movie.slug,
                    release_year: movie.release_year,
                    subscription_type: movie.subscription_type,
                    view_count: movie.view_count,
                    review_count: movie._count.reviews,
                    created_at: movie.created_at,
                    created_by: movie.creator.username,
                })),
                total,
            },
        };
    }
    async createMovie(userId, dto) {
        const slug = await this.makeUniqueSlug(dto.slug || this.slugify(dto.title));
        const movie = await this.prisma.movie.create({
            data: {
                title: dto.title,
                slug,
                description: dto.description,
                release_year: dto.release_year,
                duration_minutes: dto.duration_minutes,
                poster_url: dto.poster_url,
                rating: dto.rating,
                subscription_type: dto.subscription_type,
                created_by: userId,
                movie_categories: {
                    create: dto.category_ids.map((categoryId) => ({
                        category_id: categoryId,
                    })),
                },
            },
        });
        return {
            success: true,
            message: "Yangi kino muvaffaqiyatli qo'shildi",
            data: {
                id: movie.id,
                title: movie.title,
                slug: movie.slug,
                created_at: movie.created_at,
            },
        };
    }
    async updateMovie(movieId, dto) {
        const exists = await this.prisma.movie.findUnique({ where: { id: movieId } });
        if (!exists) {
            throw new common_1.NotFoundException('Kino topilmadi');
        }
        let slug = dto.slug;
        if (dto.title && !dto.slug) {
            slug = await this.makeUniqueSlug(this.slugify(dto.title), movieId);
        }
        if (dto.slug) {
            slug = await this.makeUniqueSlug(dto.slug, movieId);
        }
        await this.prisma.$transaction(async (tx) => {
            await tx.movie.update({
                where: { id: movieId },
                data: {
                    title: dto.title,
                    slug,
                    description: dto.description,
                    release_year: dto.release_year,
                    duration_minutes: dto.duration_minutes,
                    poster_url: dto.poster_url,
                    rating: dto.rating,
                    subscription_type: dto.subscription_type,
                },
            });
            if (dto.category_ids) {
                await tx.movieCategory.deleteMany({
                    where: { movie_id: movieId },
                });
                await tx.movieCategory.createMany({
                    data: dto.category_ids.map((categoryId) => ({
                        movie_id: movieId,
                        category_id: categoryId,
                    })),
                    skipDuplicates: true,
                });
            }
        });
        const updated = await this.prisma.movie.findUnique({ where: { id: movieId } });
        return {
            success: true,
            message: 'Kino muvaffaqiyatli yangilandi',
            data: {
                id: updated?.id,
                title: updated?.title,
                updated_at: new Date(),
            },
        };
    }
    async deleteMovie(movieId) {
        const exists = await this.prisma.movie.findUnique({ where: { id: movieId } });
        if (!exists) {
            throw new common_1.NotFoundException('Kino topilmadi');
        }
        await this.prisma.movie.delete({ where: { id: movieId } });
        return {
            success: true,
            message: "Kino muvaffaqiyatli o'chirildi",
        };
    }
    async addMovieFile(movieId, dto) {
        const movie = await this.prisma.movie.findUnique({ where: { id: movieId } });
        if (!movie) {
            throw new common_1.NotFoundException('Kino topilmadi');
        }
        const file = await this.prisma.movieFile.create({
            data: {
                movie_id: movieId,
                file_url: dto.file_url,
                quality: dto.quality,
                language: dto.language ?? 'uz',
                size_mb: dto.size_mb,
            },
        });
        return {
            success: true,
            message: 'Kino fayli muvaffaqiyatli yuklandi',
            data: {
                id: file.id,
                movie_id: file.movie_id,
                quality: this.mapQuality(file.quality),
                language: file.language,
                size_mb: file.size_mb,
                file_url: file.file_url,
            },
        };
    }
    slugify(input) {
        return input
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }
    async makeUniqueSlug(base, excludeId) {
        let slug = base;
        let counter = 1;
        while (true) {
            const found = await this.prisma.movie.findFirst({
                where: {
                    slug,
                    ...(excludeId ? { NOT: { id: excludeId } } : {}),
                },
            });
            if (!found) {
                return slug;
            }
            slug = `${base}-${counter}`;
            counter += 1;
        }
    }
    mapQuality(quality) {
        if (quality === 'Q4K') {
            return '4K';
        }
        return quality.replace('Q', '').replace('P', 'p');
    }
};
exports.MovieAdminService = MovieAdminService;
exports.MovieAdminService = MovieAdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MovieAdminService);
//# sourceMappingURL=movie-admin.service.js.map