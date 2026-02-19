export declare enum UserRole {
    SUPERADMIN = "SUPERADMIN",
    ADMIN = "ADMIN",
    TEACHER = "TEACHER",
    STUDENT = "STUDENT"
}
export declare enum UserStatus {
    active = "active",
    inactive = "inactive",
    blocked = "blocked"
}
export declare class CreateUserDto {
    first_name: string;
    last_name: string;
    password: string;
    role: UserRole;
    phone: string;
    email: string;
    address: string;
    photo?: string;
    status?: UserStatus;
}
