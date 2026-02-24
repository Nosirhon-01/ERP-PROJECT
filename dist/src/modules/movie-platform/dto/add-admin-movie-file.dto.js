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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddAdminMovieFileDto = void 0;
const class_validator_1 = require("class-validator");
const client_1 = require("@prisma/client");
class AddAdminMovieFileDto {
    file_url;
    quality;
    language;
    size_mb;
}
exports.AddAdminMovieFileDto = AddAdminMovieFileDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddAdminMovieFileDto.prototype, "file_url", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.MovieFileQuality),
    __metadata("design:type", typeof (_a = typeof client_1.MovieFileQuality !== "undefined" && client_1.MovieFileQuality) === "function" ? _a : Object)
], AddAdminMovieFileDto.prototype, "quality", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddAdminMovieFileDto.prototype, "language", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], AddAdminMovieFileDto.prototype, "size_mb", void 0);
//# sourceMappingURL=add-admin-movie-file.dto.js.map