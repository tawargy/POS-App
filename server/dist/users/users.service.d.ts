import { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { PasswordHashService } from '../utils/password-hash.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private prisma;
    private passwordHashService;
    constructor(prisma: PrismaService, passwordHashService: PasswordHashService);
    create(data: CreateUserDto): Promise<User | Error>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        name: string;
        email: string;
        password: string;
        country: string | null;
        phone: string | null;
        role: string;
        dob: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findById(id: string): Promise<User | Error>;
    findByEmail(email: string): Promise<User | Error>;
    update(id: string, data: UpdateUserDto): Promise<Error | {
        name: string;
        email: string;
        password: string;
        country: string | null;
        phone: string | null;
        role: string;
        dob: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<Error | {
        message: string;
    }>;
}
