import { PrismaService } from '../../../prisma/prisma.service';
import { CreateGroupDto } from './dto/create.group.dto';
import { UpdateGroupDto } from './dto/update.group.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class GroupsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGroupDto: CreateGroupDto): Promise<{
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
    }>;
    addUserToGroup(groupId: number, userId: number): Promise<{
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
        studentGroups: ({
            students: {
                id: number;
                phone: string;
                email: string;
                first_name: string;
                last_name: string;
                address: string;
                photo: string | null;
                status: import(".prisma/client").$Enums.StudentStatus;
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
    }>;
    findAll(pagination?: PaginationDto): Promise<{
        data: {
            id: number;
            status: import(".prisma/client").$Enums.GroupStatus;
            created_at: Date;
            update_at: Date;
            name: string;
            description: string | null;
            teachers: {
                id: number;
                phone: string;
                email: string;
                first_name: string;
                last_name: string;
            };
            course_id: number;
            teacher_id: number;
            room_id: number;
            start_date: Date;
            week_day: import("@prisma/client/runtime/library").JsonValue;
            start_time: string;
            max_student: number;
            courses: {
                id: number;
                name: string;
                level: import(".prisma/client").$Enums.CourseLevel;
            };
            rooms: {
                id: number;
                name: string;
            };
        }[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: number): Promise<{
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
        studentGroups: ({
            students: {
                id: number;
                phone: string;
                email: string;
                first_name: string;
                last_name: string;
                address: string;
                photo: string | null;
                status: import(".prisma/client").$Enums.StudentStatus;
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
    }>;
    findByName(name: string): Promise<{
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
        studentGroups: ({
            students: {
                id: number;
                phone: string;
                email: string;
                first_name: string;
                last_name: string;
                address: string;
                photo: string | null;
                status: import(".prisma/client").$Enums.StudentStatus;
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
    }>;
    update(id: number, updateGroupDto: UpdateGroupDto): Promise<{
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
    }>;
    remove(id: number): Promise<{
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
    }>;
    searchByGroupName(name: string, pagination?: PaginationDto): Promise<{
        data: ({
            teachers: {
                id: number;
                phone: string;
                email: string;
                first_name: string;
                last_name: string;
            };
            studentGroups: ({
                students: {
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
                name: string;
                level: import(".prisma/client").$Enums.CourseLevel;
            };
            rooms: {
                id: number;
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
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
}
