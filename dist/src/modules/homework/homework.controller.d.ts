import { HomeworkService } from './homework.service';
import { CreateHomeworkDto } from './dto/create.homework.dto';
import { UpdateHomeworkDto } from './dto/update.homework.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class HomeworkController {
    private readonly homeworkService;
    constructor(homeworkService: HomeworkService);
    create(createHomeworkDto: CreateHomeworkDto): Promise<{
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
        groups: {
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
        homeworkAnswerStudents: {
            id: number;
            created_at: Date;
            update_at: Date;
            file: string | null;
            title: string;
            student_id: number;
            homework_id: number;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        teacher_id: number | null;
        group_id: number;
        user_id: number | null;
        lesson_id: number;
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
            groups: {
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
            homeworkAnswerStudents: {
                id: number;
                created_at: Date;
                update_at: Date;
                file: string | null;
                title: string;
                student_id: number;
                homework_id: number;
            }[];
        } & {
            id: number;
            created_at: Date;
            update_at: Date;
            file: string | null;
            title: string;
            teacher_id: number | null;
            group_id: number;
            user_id: number | null;
            lesson_id: number;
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
        groups: {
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
        homeworkAnswerStudents: {
            id: number;
            created_at: Date;
            update_at: Date;
            file: string | null;
            title: string;
            student_id: number;
            homework_id: number;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        teacher_id: number | null;
        group_id: number;
        user_id: number | null;
        lesson_id: number;
    }) | null>;
    update(id: string, updateHomeworkDto: UpdateHomeworkDto): Promise<{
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
        groups: {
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
        homeworkAnswerStudents: {
            id: number;
            created_at: Date;
            update_at: Date;
            file: string | null;
            title: string;
            student_id: number;
            homework_id: number;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        teacher_id: number | null;
        group_id: number;
        user_id: number | null;
        lesson_id: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        teacher_id: number | null;
        group_id: number;
        user_id: number | null;
        lesson_id: number;
    }>;
}
