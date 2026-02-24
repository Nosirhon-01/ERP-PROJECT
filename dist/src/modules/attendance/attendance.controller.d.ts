import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create.attendance.dto';
import { UpdateAttendanceDto } from './dto/update.attendance.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    create(createAttendanceDto: CreateAttendanceDto): Promise<{
        lesson: {
            id: number;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            description: string | null;
            teacher_id: number | null;
            group_id: number;
            topic: string;
            user_id: number | null;
        };
        users: {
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
        } | null;
        teachers: {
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
        } | null;
        students: {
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
        };
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        teacher_id: number | null;
        student_id: number;
        user_id: number | null;
        lesson_id: number;
        isPresent: boolean;
    }>;
    findAll(pagination: PaginationDto): Promise<{
        data: ({
            lesson: {
                id: number;
                status: import(".prisma/client").$Enums.Status;
                created_at: Date;
                update_at: Date;
                description: string | null;
                teacher_id: number | null;
                group_id: number;
                topic: string;
                user_id: number | null;
            };
            users: {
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
            } | null;
            teachers: {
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
            } | null;
            students: {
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
            };
        } & {
            id: number;
            created_at: Date;
            update_at: Date;
            teacher_id: number | null;
            student_id: number;
            user_id: number | null;
            lesson_id: number;
            isPresent: boolean;
        })[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: string): Promise<({
        lesson: {
            id: number;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            description: string | null;
            teacher_id: number | null;
            group_id: number;
            topic: string;
            user_id: number | null;
        };
        users: {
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
        } | null;
        teachers: {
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
        } | null;
        students: {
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
        };
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        teacher_id: number | null;
        student_id: number;
        user_id: number | null;
        lesson_id: number;
        isPresent: boolean;
    }) | null>;
    update(id: string, updateAttendanceDto: UpdateAttendanceDto): Promise<{
        lesson: {
            id: number;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            description: string | null;
            teacher_id: number | null;
            group_id: number;
            topic: string;
            user_id: number | null;
        };
        users: {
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
        } | null;
        teachers: {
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
        } | null;
        students: {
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
        };
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        teacher_id: number | null;
        student_id: number;
        user_id: number | null;
        lesson_id: number;
        isPresent: boolean;
    }>;
    remove(id: string): Promise<{
        id: number;
        created_at: Date;
        update_at: Date;
        teacher_id: number | null;
        student_id: number;
        user_id: number | null;
        lesson_id: number;
        isPresent: boolean;
    }>;
}
