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
exports.MovieProfileController = void 0;
const common_1 = require("@nestjs/common");
const jwt_guard_1 = require("../../guard/jwt.guard");
const movie_profile_service_1 = require("./movie-profile.service");
const update_movie_profile_dto_1 = require("./dto/update-movie-profile.dto");
let MovieProfileController = class MovieProfileController {
    movieProfileService;
    constructor(movieProfileService) {
        this.movieProfileService = movieProfileService;
    }
    getProfile(req) {
        return this.movieProfileService.getProfile(req.user.id);
    }
    updateProfile(req, dto) {
        return this.movieProfileService.updateProfile(req.user.id, dto);
    }
};
exports.MovieProfileController = MovieProfileController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MovieProfileController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Put)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, update_movie_profile_dto_1.UpdateMovieProfileDto]),
    __metadata("design:returntype", void 0)
], MovieProfileController.prototype, "updateProfile", null);
exports.MovieProfileController = MovieProfileController = __decorate([
    (0, common_1.Controller)('api/profile'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [movie_profile_service_1.MovieProfileService])
], MovieProfileController);
//# sourceMappingURL=movie-profile.controller.js.map