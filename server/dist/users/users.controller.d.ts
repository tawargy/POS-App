import { User } from '@prisma/client';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    omitPassword(object: User): Omit<User, 'password'>;
    create(createUserDto: CreateUserDto): Promise<Omit<{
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
    }, "password">>;
    findAll(): Promise<Omit<{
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
    }, "password">[]>;
    findOne(id: string): Promise<Omit<{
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
    }, "password">>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<Omit<{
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
    }, "password">>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
