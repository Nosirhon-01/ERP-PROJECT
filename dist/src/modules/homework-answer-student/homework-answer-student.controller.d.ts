import { HomeworkAnswerStudentService } from './homework-answer-student.service';
import { CreateHomeworkAnswerStudentDto } from './dto/create.homework-answer-student.dto';
import { UpdateHomeworkAnswerStudentDto } from './dto/update.homework-answer-student.dto';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class HomeworkAnswerStudentController {
    private readonly homeworkAnswerStudentService;
    constructor(homeworkAnswerStudentService: HomeworkAnswerStudentService);
    create(createHomeworkAnswerStudentDto: CreateHomeworkAnswerStudentDto): Promise<{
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
        };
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
        homeworkResults: {
            id: number;
            created_at: Date;
            update_at: Date;
            homework_answer_student_id: number;
            score: number | null;
            comment: string | null;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        student_id: number;
        homework_id: number;
    }>;
    findAll(pagination: PaginationDto): Promise<{
        data: ({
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
            };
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
            homeworkResults: {
                id: number;
                created_at: Date;
                update_at: Date;
                homework_answer_student_id: number;
                score: number | null;
                comment: string | null;
            }[];
        } & {
            id: number;
            created_at: Date;
            update_at: Date;
            file: string | null;
            title: string;
            student_id: number;
            homework_id: number;
        })[];
        total: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
    findOne(id: string): Promise<({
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
        };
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
        homeworkResults: {
            id: number;
            created_at: Date;
            update_at: Date;
            homework_answer_student_id: number;
            score: number | null;
            comment: string | null;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        student_id: number;
        homework_id: number;
    }) | null>;
    update(id: string, updateHomeworkAnswerStudentDto: UpdateHomeworkAnswerStudentDto): Promise<{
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
        };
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
        homeworkResults: {
            id: number;
            created_at: Date;
            update_at: Date;
            homework_answer_student_id: number;
            score: number | null;
            comment: string | null;
        }[];
    } & {
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        student_id: number;
        homework_id: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        created_at: Date;
        update_at: Date;
        file: string | null;
        title: string;
        student_id: number;
        homework_id: number;
    }>;
}
