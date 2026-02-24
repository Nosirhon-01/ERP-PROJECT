import { PrismaService } from '../../../prisma/prisma.service';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class SearchService {
    private prisma;
    constructor(prisma: PrismaService);
    searchTeachersByName(name: string): Promise<({
        groups: ({
            courses: {
                id: number;
                status: import(".prisma/client").$Enums.Status;
                created_at: Date;
                update_at: Date;
                name: string;
                description: string | null;
                price: import("@prisma/client/runtime/library").Decimal;
                duration_month: number;
                duration_hours: number;
                level: import(".prisma/client").$Enums.CourseLevel;
            };
            rooms: {
                id: number;
                created_at: Date;
                update_at: Date;
                name: string;
            };
        } & {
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
        })[];
    } & {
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
    })[]>;
    searchStudentById(studentId: number): Promise<{
        studentGroups: ({
            groups: {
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
                };
                courses: {
                    id: number;
                    status: import(".prisma/client").$Enums.Status;
                    created_at: Date;
                    update_at: Date;
                    name: string;
                    description: string | null;
                    price: import("@prisma/client/runtime/library").Decimal;
                    duration_month: number;
                    duration_hours: number;
                    level: import(".prisma/client").$Enums.CourseLevel;
                };
                rooms: {
                    id: number;
                    created_at: Date;
                    update_at: Date;
                    name: string;
                };
            } & {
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
        } & {
            id: number;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            student_id: number;
            group_id: number;
        })[];
    } & {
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
    searchStudentByEmail(email: string): Promise<{
        studentGroups: ({
            groups: {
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
                };
                courses: {
                    id: number;
                    status: import(".prisma/client").$Enums.Status;
                    created_at: Date;
                    update_at: Date;
                    name: string;
                    description: string | null;
                    price: import("@prisma/client/runtime/library").Decimal;
                    duration_month: number;
                    duration_hours: number;
                    level: import(".prisma/client").$Enums.CourseLevel;
                };
                rooms: {
                    id: number;
                    created_at: Date;
                    update_at: Date;
                    name: string;
                };
            } & {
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
        } & {
            id: number;
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            student_id: number;
            group_id: number;
        })[];
    } & {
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
    getTeacherGroups(teacherId: number): Promise<{
        groups: ({
            studentGroups: ({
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
                status: import(".prisma/client").$Enums.Status;
                created_at: Date;
                update_at: Date;
                student_id: number;
                group_id: number;
            })[];
            courses: {
                id: number;
                status: import(".prisma/client").$Enums.Status;
                created_at: Date;
                update_at: Date;
                name: string;
                description: string | null;
                price: import("@prisma/client/runtime/library").Decimal;
                duration_month: number;
                duration_hours: number;
                level: import(".prisma/client").$Enums.CourseLevel;
            };
            rooms: {
                id: number;
                created_at: Date;
                update_at: Date;
                name: string;
            };
        } & {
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
        })[];
    } & {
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
    getStudentsByRoomId(roomId: number, pagination?: PaginationDto): Promise<{
        room: {
            id: number;
            name: string;
        };
        students: any[];
        total_students: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
}
