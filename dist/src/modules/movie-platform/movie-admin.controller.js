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
exports.MovieAdminController = void 0;
const common_1 = require("@nestjs/common");
const jwt_guard_1 = require("../../guard/jwt.guard");
const role_guard_1 = require("../../guard/role.guard");
const roles_decorator_1 = require("../../guard/roles.decorator");
const movie_admin_service_1 = require("./movie-admin.service");
const admin_movies_query_dto_1 = require("./dto/admin-movies-query.dto");
const create_admin_movie_dto_1 = require("./dto/create-admin-movie.dto");
const update_admin_movie_dto_1 = require("./dto/update-admin-movie.dto");
const add_admin_movie_file_dto_1 = require("./dto/add-admin-movie-file.dto");
let MovieAdminController = class MovieAdminController {
    movieAdminService;
    constructor(movieAdminService) {
        this.movieAdminService = movieAdminService;
    }
    getAdminMovies(query) {
        return this.movieAdminService.getAdminMovies(query);
    }
    createMovie(req, dto) {
        return this.movieAdminService.createMovie(req.user.id, dto);
    }
    updateMovie(movieId, dto) {
        return this.movieAdminService.updateMovie(movieId, dto);
    }
    deleteMovie(movieId) {
        return this.movieAdminService.deleteMovie(movieId);
    }
    addMovieFile(movieId, dto) {
        return this.movieAdminService.addMovieFile(movieId, dto);
    }
};
exports.MovieAdminController = MovieAdminController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_movies_query_dto_1.AdminMoviesQueryDto]),
    __metadata("design:returntype", void 0)
], MovieAdminController.prototype, "getAdminMovies", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_admin_movie_dto_1.CreateAdminMovieDto]),
    __metadata("design:returntype", void 0)
], MovieAdminController.prototype, "createMovie", null);
__decorate([
    (0, common_1.Put)(':movie_id'),
    __param(0, (0, common_1.Param)('movie_id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_admin_movie_dto_1.UpdateAdminMovieDto]),
    __metadata("design:returntype", void 0)
], MovieAdminController.prototype, "updateMovie", null);
__decorate([
    (0, common_1.Delete)(':movie_id'),
    __param(0, (0, common_1.Param)('movie_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MovieAdminController.prototype, "deleteMovie", null);
__decorate([
    (0, common_1.Post)(':movie_id/files'),
    __param(0, (0, common_1.Param)('movie_id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, add_admin_movie_file_dto_1.AddAdminMovieFileDto]),
    __metadata("design:returntype", void 0)
], MovieAdminController.prototype, "addMovieFile", null);
exports.MovieAdminController = MovieAdminController = __decorate([
    (0, common_1.Controller)('api/admin/movies'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin', 'superadmin'),
    __metadata("design:paramtypes", [movie_admin_service_1.MovieAdminService])
], MovieAdminController);
//# sourceMappingURL=movie-admin.controller.js.map