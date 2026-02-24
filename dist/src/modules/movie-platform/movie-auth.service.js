"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieAuthService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const client_1 = require("@prisma/client");
let MovieAuthService = class MovieAuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(dto) {
        const exists = await this.prisma.movieUser.findFirst({
            where: {
                OR: [{ username: dto.username }, { email: dto.email }],
            },
        });
        if (exists) {
            throw new common_1.ConflictException('Username yoki email band');
        }
        const passwordHash = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.movieUser.create({
            data: {
                username: dto.username,
                email: dto.email,
                password_hash: passwordHash,
            },
        });
        return {
            success: true,
            message: "Ro'yxatdan muvaffaqiyatli o'tdingiz",
            data: {
                user_id: user.id,
                username: user.username,
                role: user.role,
                created_at: user.created_at,
            },
        };
    }
    async login(dto) {
        const user = await this.prisma.movieUser.findUnique({
            where: { email: dto.email },
        });
        if (!user) {
            throw new common_1.UnauthorizedException("Email yoki parol noto'g'ri");
        }
        const isValid = await bcrypt.compare(dto.password, user.password_hash);
        if (!isValid) {
            throw new common_1.UnauthorizedException("Email yoki parol noto'g'ri");
        }
        const activeSubscription = await this.prisma.userSubscription.findFirst({
            where: {
                user_id: user.id,
                status: client_1.SubscriptionStatus.active,
                OR: [{ end_date: null }, { end_date: { gte: new Date() } }],
            },
            include: {
                plan: true,
            },
            orderBy: {
                start_date: 'desc',
            },
        });
        const token = await this.jwtService.signAsync({
            sub: user.id,
            email: user.email,
            role: user.role,
        });
        return {
            token,
            payload: {
                success: true,
                message: 'Muvaffaqiyatli kirildi',
                data: {
                    user_id: user.id,
                    username: user.username,
                    role: user.role,
                    subscription: activeSubscription
                        ? {
                            plan_name: activeSubscription.plan.name,
                            expires_at: activeSubscription.end_date,
                        }
                        : {
                            plan_name: 'Free',
                            expires_at: null,
                        },
                },
            },
        };
    }
};
exports.MovieAuthService = MovieAuthService;
exports.MovieAuthService = MovieAuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], MovieAuthService);
//# sourceMappingURL=movie-auth.service.js.map