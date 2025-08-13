import { User } from '@prisma/client';
import { AuthService } from './auth.service';
import { RequestWithUser } from './interfaces/request-with-user.interface';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(req: RequestWithUser): {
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
    };
    getProfile(request: RequestWithUser): User | null;
}
