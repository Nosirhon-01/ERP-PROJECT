import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create.student.dto';
import { UpdateStudentDto } from './dto/update.student.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    create(createStudentDto: CreateStudentDto): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.StudentStatus;
        created_at: Date;
        update_at: Date;
        birth_date: Date;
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
            status: import(".prisma/client").$Enums.StudentStatus;
            created_at: Date;
            update_at: Date;
            birth_date: Date;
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
        status: import(".prisma/client").$Enums.StudentStatus;
        created_at: Date;
        update_at: Date;
        birth_date: Date;
    }>;
    update(id: number, updateStudentDto: UpdateStudentDto): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        address: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.StudentStatus;
        created_at: Date;
        update_at: Date;
        birth_date: Date;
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
        status: import(".prisma/client").$Enums.StudentStatus;
        created_at: Date;
        update_at: Date;
        birth_date: Date;
    }>;
    uploadPhoto(id: number, file: Express.Multer.File): Promise<{
        id: number;
        phone: string;
        email: string;
        first_name: string;
        last_name: string;
        photo: string | null;
        status: import(".prisma/client").$Enums.StudentStatus;
        update_at: Date;
    }>;
}
