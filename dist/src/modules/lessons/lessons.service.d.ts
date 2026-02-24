import { PrismaService } from '../../../prisma/prisma.service';
import { CreateLessonDto } from './dto/create.lesson.dto';
import { UpdateLessonDto } from './dto/update.lesson.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class LessonsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateLessonDto): Promise<{
        group: {
            id: number;
            status: import(".prisma/client").$Enums.GroupStatus;
            created_at: Date;
            update_at: Date;
            name: string;
            description: string | null;
            course_id: number;
            teacher_id: number;
            room_id: number;
            start_date: Date;
            week_day: import("@prisma/client/runtime/library").JsonValue | null;
            start_time: string;
            max_student: number;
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
    } & {
        id: number;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
        description: string | null;
        teacher_id: number | null;
        group_id: number;
        topic: string;
        user_id: number | null;
    }>;
    findAll(pagination?: PaginationDto): Promise<{
        data: ({
            group: {
                id: number;
                status: import(".prisma/client").$Enums.GroupStatus;
                created_at: Date;
                update_at: Date;
                name: string;
                description: string | null;
                course_id: number;
                teacher_id: number;
                room_id: number;
                start_date: Date;
                week_day: import("@prisma/client/runtime/library").JsonValue | null;
                start_time: string;
                max_student: number;
            };
            homework: {
                id: number;
                created_at: Date;
                update_at: Date;
                file: string | null;
                title: string;
                teacher_id: number | null;
                group_id: number;
                user_id: number | null;
                lesson_id: number;
            }[];
            attendances: {
                id: number;
                created_at: Date;
                update_at: Date;
                teacher_id: number | null;
                student_id: number;
                user_id: number | null;
                lesson_id: number;
                isPresent: boolean;
            }[];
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
        } & {
            id: number;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            description: string | null;
            teacher_id: number | null;
            group_id: number;
            topic: string;
            user_id: number | null;
        })[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: number): Promise<{
        group: {
            id: number;
            status: import(".prisma/client").$Enums.GroupStatus;
            created_at: Date;
            update_at: Date;
            name: string;
            description: string | null;
            course_id: number;
            teacher_id: number;
            room_id: number;
            start_date: Date;
            week_day: import("@prisma/client/runtime/library").JsonValue | null;
            start_time: string;
            max_student: number;
        };
        homework: {
            id: number;
            created_at: Date;
            update_at: Date;
            file: string | null;
            title: string;
            teacher_id: number | null;
            group_id: number;
            user_id: number | null;
            lesson_id: number;
        }[];
        attendances: {
            id: number;
            created_at: Date;
            update_at: Date;
            teacher_id: number | null;
            student_id: number;
            user_id: number | null;
            lesson_id: number;
            isPresent: boolean;
        }[];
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
    } & {
        id: number;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
        description: string | null;
        teacher_id: number | null;
        group_id: number;
        topic: string;
        user_id: number | null;
    }>;
    update(id: number, dto: UpdateLessonDto): Promise<{
        group: {
            id: number;
            status: import(".prisma/client").$Enums.GroupStatus;
            created_at: Date;
            update_at: Date;
            name: string;
            description: string | null;
            course_id: number;
            teacher_id: number;
            room_id: number;
            start_date: Date;
            week_day: import("@prisma/client/runtime/library").JsonValue | null;
            start_time: string;
            max_student: number;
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
    } & {
        id: number;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
        description: string | null;
        teacher_id: number | null;
        group_id: number;
        topic: string;
        user_id: number | null;
    }>;
    remove(id: number): Promise<{
        id: number;
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
        description: string | null;
        teacher_id: number | null;
        group_id: number;
        topic: string;
        user_id: number | null;
    }>;
}
