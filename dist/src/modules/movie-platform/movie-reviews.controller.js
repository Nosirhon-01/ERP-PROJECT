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
exports.MovieReviewsController = void 0;
const common_1 = require("@nestjs/common");
const jwt_guard_1 = require("../../guard/jwt.guard");
const movie_reviews_service_1 = require("./movie-reviews.service");
const create_movie_review_dto_1 = require("./dto/create-movie-review.dto");
let MovieReviewsController = class MovieReviewsController {
    movieReviewsService;
    constructor(movieReviewsService) {
        this.movieReviewsService = movieReviewsService;
    }
    addReview(req, movieId, dto) {
        return this.movieReviewsService.addReview(req.user.id, movieId, dto);
    }
    deleteReview(req, movieId, reviewId) {
        return this.movieReviewsService.deleteReview(req.user.id, req.user.role, movieId, reviewId);
    }
};
exports.MovieReviewsController = MovieReviewsController;
__decorate([
    (0, common_1.Post)(':movie_id/reviews'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('movie_id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, create_movie_review_dto_1.CreateMovieReviewDto]),
    __metadata("design:returntype", void 0)
], MovieReviewsController.prototype, "addReview", null);
__decorate([
    (0, common_1.Delete)(':movie_id/reviews/:review_id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('movie_id')),
    __param(2, (0, common_1.Param)('review_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], MovieReviewsController.prototype, "deleteReview", null);
exports.MovieReviewsController = MovieReviewsController = __decorate([
    (0, common_1.Controller)('api/movies'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [movie_reviews_service_1.MovieReviewsService])
], MovieReviewsController);
//# sourceMappingURL=movie-reviews.controller.js.map