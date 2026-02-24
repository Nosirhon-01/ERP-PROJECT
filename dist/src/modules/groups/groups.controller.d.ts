import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create.group.dto';
import { UpdateGroupDto } from './dto/update.group.dto';
import { AddUserToGroupDto } from './dto/add-user.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class GroupsController {
    private readonly groupsService;
    constructor(groupsService: GroupsService);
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
    findAll(pagination: PaginationDto): Promise<{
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
    searchByName(name: string, pagination: PaginationDto): Promise<{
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
    addUserToGroup(groupId: number, addUserDto: AddUserToGroupDto): Promise<{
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
}
