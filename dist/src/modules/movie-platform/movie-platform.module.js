"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviePlatformModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const passport_1 = require("@nestjs/passport");
const prisma_module_1 = require("../../../prisma/prisma.module");
const jwt_guard_1 = require("../../guard/jwt.guard");
const movie_auth_controller_1 = require("./movie-auth.controller");
const movie_auth_service_1 = require("./movie-auth.service");
const movie_profile_controller_1 = require("./movie-profile.controller");
const movie_profile_service_1 = require("./movie-profile.service");
const movie_subscription_controller_1 = require("./movie-subscription.controller");
const movie_subscription_service_1 = require("./movie-subscription.service");
const movie_movies_controller_1 = require("./movie-movies.controller");
const movie_movies_service_1 = require("./movie-movies.service");
const movie_favorites_controller_1 = require("./movie-favorites.controller");
const movie_favorites_service_1 = require("./movie-favorites.service");
const movie_reviews_controller_1 = require("./movie-reviews.controller");
const movie_reviews_service_1 = require("./movie-reviews.service");
const movie_admin_controller_1 = require("./movie-admin.controller");
const movie_admin_service_1 = require("./movie-admin.service");
let MoviePlatformModule = class MoviePlatformModule {
};
exports.MoviePlatformModule = MoviePlatformModule;
exports.MoviePlatformModule = MoviePlatformModule = __decorate([
    (0, common_1.Module)({
        imports: [
            prisma_module_1.PrismaModule,
            config_1.ConfigModule,
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (configService) => ({
                    secret: configService.get('JWT_SECRET') || 'shaftoli',
                    signOptions: { expiresIn: '7d' },
                }),
            }),
        ],
        controllers: [
            movie_auth_controller_1.MovieAuthController,
            movie_profile_controller_1.MovieProfileController,
            movie_subscription_controller_1.MovieSubscriptionController,
            movie_movies_controller_1.MovieMoviesController,
            movie_favorites_controller_1.MovieFavoritesController,
            movie_reviews_controller_1.MovieReviewsController,
            movie_admin_controller_1.MovieAdminController,
        ],
        providers: [
            jwt_guard_1.JwtStrategy,
            movie_auth_service_1.MovieAuthService,
            movie_profile_service_1.MovieProfileService,
            movie_subscription_service_1.MovieSubscriptionService,
            movie_movies_service_1.MovieMoviesService,
            movie_favorites_service_1.MovieFavoritesService,
            movie_reviews_service_1.MovieReviewsService,
            movie_admin_service_1.MovieAdminService,
        ],
    })
], MoviePlatformModule);
//# sourceMappingURL=movie-platform.module.js.map