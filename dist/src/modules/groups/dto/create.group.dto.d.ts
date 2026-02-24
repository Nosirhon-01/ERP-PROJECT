export declare class CreateGroupDto {
    name: string;
    description?: string;
    course_id: number;
    teacher_id: number;
    room_id: number;
    start_date: string;
    week_day?: string[];
    start_time: string;
    max_student: number;
}
