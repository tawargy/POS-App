"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const users_service_1 = require("../users/users.service");
const password_hash_service_1 = require("../utils/password-hash.service");
let AuthService = class AuthService {
    usersService;
    passwordHashService;
    jwtService;
    constructor(usersService, passwordHashService, jwtService) {
        this.usersService = usersService;
        this.passwordHashService = passwordHashService;
        this.jwtService = jwtService;
    }
    async authenticate(authInput) {
        const { username, password } = authInput;
        const user = await this.usersService.findByEmail(username);
        if (user instanceof Error || !user) {
            return null;
        }
        const isPasswordValid = await this.passwordHashService.comparePasswords(password, user.password);
        if (!isPasswordValid) {
            return null;
        }
        const payload = { username: user.email, sub: user.id };
        const accessToken = this.jwtService.sign(payload);
        return {
            accessToken: accessToken,
            user: {
                id: user.id,
                username: user.email,
            },
        };
    }
    async getUserFromRequest(request) {
        const authHeader = request.headers.authorization;
        const token = authHeader?.split(' ').at(1)?.trim();
        if (!token) {
            return null;
        }
        try {
            const decoded = await this.jwtService.verifyAsync(token);
            const userId = decoded?.sub;
            if (!userId)
                return null;
            const user = await this.usersService.findById(userId);
            return user instanceof Error ? null : user;
        }
        catch {
            throw new common_1.UnauthorizedException(`Invalid token`);
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        password_hash_service_1.PasswordHashService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map