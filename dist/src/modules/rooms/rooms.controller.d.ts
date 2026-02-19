import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create.room.dto';
import { UpdateRoomDto } from './dto/update.room.dto';
export declare class RoomsController {
    private readonly roomsService;
    constructor(roomsService: RoomsService);
    create(createRoomDto: CreateRoomDto): Promise<{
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
            week_day: import("@prisma/client/runtime/library").JsonValue;
            start_time: string;
            max_student: number;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        name: string;
    }>;
    findAll(): Promise<({
        groups: ({
            studentGroups: {
                id: number;
                status: import(".prisma/client").$Enums.Status;
                created_at: Date;
                update_at: Date;
                student_id: number;
                group_id: number;
            }[];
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
            week_day: import("@prisma/client/runtime/library").JsonValue;
            start_time: string;
            max_student: number;
        })[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        name: string;
    })[]>;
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
            week_day: import("@prisma/client/runtime/library").JsonValue;
            start_time: string;
            max_student: number;
        })[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        name: string;
    }>;
    getStudentsByRoom(id: number): Promise<any[]>;
    update(id: number, updateRoomDto: UpdateRoomDto): Promise<{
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
            week_day: import("@prisma/client/runtime/library").JsonValue;
            start_time: string;
            max_student: number;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        name: string;
    }>;
    deactivate(id: number): Promise<({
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
            week_day: import("@prisma/client/runtime/library").JsonValue;
            start_time: string;
            max_student: number;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        name: string;
    }) | null>;
}
