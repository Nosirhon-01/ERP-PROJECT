import { PrismaService } from '../../../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { CreateUserDto } from './dto/create.user.dto';
import { UpdateUserDto } from './dto/update.user.dto';
import { PaginationDto } from 'src/dto/pagination.dto';
type SafeUser = {
    id: number;
    first_name: string;
    last_name: string;
    role: string;
    phone: string;
    email: string;
    address: string;
    photo?: string | null;
    status: string;
    created_at: Date;
    updated_at: Date;
};
export declare class UsersService {
    private prisma;
    private authService;
    constructor(prisma: PrismaService, authService: AuthService);
    create(dto: CreateUserDto): Promise<{
        user: SafeUser;
        access_token: string;
    }>;
    findAll(pagination?: PaginationDto): Promise<{
        data: SafeUser[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: number): Promise<SafeUser>;
    update(id: number, dto: UpdateUserDto): Promise<SafeUser>;
    remove(id: number): Promise<void>;
    findByEmailOrPhone(identifier: string): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        password: string;
        role: import(".prisma/client").$Enums.Role;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
    } | null>;
    private toSafeUser;
}
export {};
