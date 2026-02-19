declare enum Status {
    active = "active",
    inactive = "inactive",
    freeze = "freeze"
}
export declare class UpdateLessonDto {
    group_id?: number;
    teacher_id?: number;
    user_id?: number;
    topic?: string;
    description?: string;
    status?: Status;
}
export {};
