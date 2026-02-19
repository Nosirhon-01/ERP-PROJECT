declare enum CourseLevel {
    beginner = "beginner",
    intermediate = "intermediate",
    advanced = "advanced"
}
export declare class CreateCourseDto {
    name: string;
    description?: string;
    price: number;
    duration_month: number;
    duration_hours: number;
    level: CourseLevel;
}
export {};
