import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create.course.dto';
import { UpdateCourseDto } from './dto/update.course.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class CoursesController {
    private readonly coursesService;
    constructor(coursesService: CoursesService);
    create(createCourseDto: CreateCourseDto): Promise<{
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
        }[];
    } & {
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
    }>;
    findAll(pagination: PaginationDto): Promise<{
        data: ({
            groups: ({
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
            status: import(".prisma/client").$Enums.Status;
            created_at: Date;
            update_at: Date;
            name: string;
            description: string | null;
            price: import("@prisma/client/runtime/library").Decimal;
            duration_month: number;
            duration_hours: number;
            level: import(".prisma/client").$Enums.CourseLevel;
        })[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: number): Promise<{
        groups: ({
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
            studentGroups: {
                id: number;
                status: import(".prisma/client").$Enums.Status;
                created_at: Date;
                update_at: Date;
                student_id: number;
                group_id: number;
            }[];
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
        status: import(".prisma/client").$Enums.Status;
        created_at: Date;
        update_at: Date;
        name: string;
        description: string | null;
        price: import("@prisma/client/runtime/library").Decimal;
        duration_month: number;
        duration_hours: number;
        level: import(".prisma/client").$Enums.CourseLevel;
    }>;
    update(id: number, updateCourseDto: UpdateCourseDto): Promise<{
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
        }[];
    } & {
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
    }>;
    delete(id: number): Promise<{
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
    }>;
}
