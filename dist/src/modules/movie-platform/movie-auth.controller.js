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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieAuthController = void 0;
const common_1 = require("@nestjs/common");
const movie_auth_service_1 = require("./movie-auth.service");
const register_movie_user_dto_1 = require("./dto/register-movie-user.dto");
const login_movie_user_dto_1 = require("./dto/login-movie-user.dto");
let MovieAuthController = class MovieAuthController {
    movieAuthService;
    constructor(movieAuthService) {
        this.movieAuthService = movieAuthService;
    }
    async register(dto) {
        return this.movieAuthService.register(dto);
    }
    async login(dto, res) {
        const result = await this.movieAuthService.login(dto);
        res.cookie('auth_token', result.token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return result.payload;
    }
    logout(res) {
        res.clearCookie('auth_token');
        return {
            success: true,
            message: 'Muvaffaqiyatli tizimdan chiqildi',
        };
    }
};
exports.MovieAuthController = MovieAuthController;
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_movie_user_dto_1.RegisterMovieUserDto]),
    __metadata("design:returntype", Promise)
], MovieAuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_movie_user_dto_1.LoginMovieUserDto, Object]),
    __metadata("design:returntype", Promise)
], MovieAuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MovieAuthController.prototype, "logout", null);
exports.MovieAuthController = MovieAuthController = __decorate([
    (0, common_1.Controller)('api/auth'),
    __metadata("design:paramtypes", [movie_auth_service_1.MovieAuthService])
], MovieAuthController);
//# sourceMappingURL=movie-auth.controller.js.map