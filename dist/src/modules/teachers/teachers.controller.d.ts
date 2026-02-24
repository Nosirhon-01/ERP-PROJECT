import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create.teacher.dto';
import { UpdateTeacherDto } from './dto/update.teacher.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class TeachersController {
    private readonly teachersService;
    constructor(teachersService: TeachersService);
    create(createTeacherDto: CreateTeacherDto): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        password: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
    }>;
    findAll(pagination: PaginationDto): Promise<{
        data: {
            id: number;
            phone: string;
            email: string;
            first_name: string;
            last_name: string;
            address: string;
            photo: string | null;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
        }[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: number): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
    }>;
    update(id: number, updateTeacherDto: UpdateTeacherDto): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
    }>;
    remove(id: number): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        password: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
    }>;
    uploadPhoto(id: number, file: Express.Multer.File): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        password: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
    }>;
}
