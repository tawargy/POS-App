export declare enum Role {
    ADMIN = "ADMIN",
    USER = "USER",
    MODERATOR = "MODERATOR"
}
export declare class CreateUserDto {
    name: string;
    email: string;
    password: string;
    country: string;
    phone: string;
    role: Role;
    dob: string;
}
