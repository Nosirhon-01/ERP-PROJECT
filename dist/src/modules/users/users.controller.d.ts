import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create.user.dto';
import { UpdateUserDto } from './dto/update.user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto): Promise<{
        user: {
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
        access_token: string;
    }>;
    findAll(): Promise<{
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
    }[]>;
    findOne(id: number): Promise<{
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
    }>;
    update(id: number, dto: UpdateUserDto): Promise<{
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
    }>;
    remove(id: number): Promise<void>;
}
