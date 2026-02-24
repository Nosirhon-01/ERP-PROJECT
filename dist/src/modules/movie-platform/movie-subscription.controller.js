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
exports.MovieSubscriptionController = void 0;
const common_1 = require("@nestjs/common");
const jwt_guard_1 = require("../../guard/jwt.guard");
const movie_subscription_service_1 = require("./movie-subscription.service");
const purchase_subscription_dto_1 = require("./dto/purchase-subscription.dto");
let MovieSubscriptionController = class MovieSubscriptionController {
    movieSubscriptionService;
    constructor(movieSubscriptionService) {
        this.movieSubscriptionService = movieSubscriptionService;
    }
    getPlans() {
        return this.movieSubscriptionService.getPlans();
    }
    purchase(req, dto) {
        return this.movieSubscriptionService.purchase(req.user.id, dto);
    }
};
exports.MovieSubscriptionController = MovieSubscriptionController;
__decorate([
    (0, common_1.Get)('plans'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MovieSubscriptionController.prototype, "getPlans", null);
__decorate([
    (0, common_1.Post)('purchase'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, purchase_subscription_dto_1.PurchaseSubscriptionDto]),
    __metadata("design:returntype", void 0)
], MovieSubscriptionController.prototype, "purchase", null);
exports.MovieSubscriptionController = MovieSubscriptionController = __decorate([
    (0, common_1.Controller)('api/subscription'),
    __metadata("design:paramtypes", [movie_subscription_service_1.MovieSubscriptionService])
], MovieSubscriptionController);
//# sourceMappingURL=movie-subscription.controller.js.map