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
exports.MovieFavoritesController = void 0;
const common_1 = require("@nestjs/common");
const jwt_guard_1 = require("../../guard/jwt.guard");
const movie_favorites_service_1 = require("./movie-favorites.service");
const add_favorite_dto_1 = require("./dto/add-favorite.dto");
let MovieFavoritesController = class MovieFavoritesController {
    movieFavoritesService;
    constructor(movieFavoritesService) {
        this.movieFavoritesService = movieFavoritesService;
    }
    getFavorites(req) {
        return this.movieFavoritesService.getFavorites(req.user.id);
    }
    addFavorite(req, dto) {
        return this.movieFavoritesService.addFavorite(req.user.id, dto);
    }
    removeFavorite(req, movieId) {
        return this.movieFavoritesService.removeFavorite(req.user.id, movieId);
    }
};
exports.MovieFavoritesController = MovieFavoritesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MovieFavoritesController.prototype, "getFavorites", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, add_favorite_dto_1.AddFavoriteDto]),
    __metadata("design:returntype", void 0)
], MovieFavoritesController.prototype, "addFavorite", null);
__decorate([
    (0, common_1.Delete)(':movie_id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('movie_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], MovieFavoritesController.prototype, "removeFavorite", null);
exports.MovieFavoritesController = MovieFavoritesController = __decorate([
    (0, common_1.Controller)('api/favorites'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [movie_favorites_service_1.MovieFavoritesService])
], MovieFavoritesController);
//# sourceMappingURL=movie-favorites.controller.js.map