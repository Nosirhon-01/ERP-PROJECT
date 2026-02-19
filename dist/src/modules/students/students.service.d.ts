import { PrismaService } from '../../../prisma/prisma.service';
import { CreateStudentDto } from './dto/create.student.dto';
import { UpdateStudentDto } from './dto/update.student.dto';
export declare class StudentsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createStudentDto: CreateStudentDto): Promise<{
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
    findAll(): Promise<{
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
    }[]>;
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
    updatePhoto(id: number, photoPath: string): Promise<{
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
}
