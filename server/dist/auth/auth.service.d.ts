import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import { Request } from 'express';
import { UsersService } from '../users/users.service';
import { PasswordHashService } from '../utils/password-hash.service';
import { AuthInputDto } from './dto/authInputDto';
import { SignInResponseDto } from './dto/signInResponseDto';
export declare class AuthService {
    private readonly usersService;
    private readonly passwordHashService;
    private readonly jwtService;
    constructor(usersService: UsersService, passwordHashService: PasswordHashService, jwtService: JwtService);
    authenticate(authInput: AuthInputDto): Promise<SignInResponseDto | null>;
    getUserFromRequest(request: Request): Promise<User | null>;
}
