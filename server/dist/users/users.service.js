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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const password_hash_service_1 = require("../utils/password-hash.service");
let UsersService = class UsersService {
    prisma;
    passwordHashService;
    constructor(prisma, passwordHashService) {
        this.prisma = prisma;
        this.passwordHashService = passwordHashService;
    }
    async create(data) {
        const userExists = await this.prisma.user.findUnique({
            where: { email: data.email },
        });
        if (userExists) {
            return new Error('User already exists');
        }
        const result = await this.passwordHashService.hashPassword(data.password);
        if (result instanceof Error) {
            return result;
        }
        data.password = result;
        const user = await this.prisma.user.create({ data });
        if (!user) {
            return new Error('User creation failed');
        }
        return user;
    }
    findAll() {
        const users = this.prisma.user.findMany();
        console.log(users);
        return users;
    }
    async findById(id) {
        const result = await this.prisma.user.findFirst({
            where: { id },
        });
        if (!result) {
            return new Error('User not found');
        }
        return result;
    }
    async findByEmail(email) {
        const user = await this.prisma.user.findUnique({
            where: { email },
        });
        if (!user) {
            return new Error('User not found');
        }
        return user;
    }
    async update(id, data) {
        const user = await this.prisma.user.findFirst({ where: { id } });
        if (!user) {
            return new Error('User not found');
        }
        if (data.email) {
            const existingUser = await this.prisma.user.findUnique({
                where: { email: data.email },
            });
            if (existingUser && existingUser.id !== id) {
                return new Error('Email already in use');
            }
        }
        const updateData = { ...data };
        if (data.password) {
            const hashedPassword = await this.passwordHashService.hashPassword(data.password);
            if (hashedPassword instanceof Error) {
                return hashedPassword;
            }
            updateData.password = hashedPassword;
        }
        return this.prisma.user.update({ where: { id }, data: updateData });
    }
    async remove(id) {
        const user = await this.prisma.user.findFirst({ where: { id } });
        if (!user) {
            return new Error('User not found');
        }
        const result = await this.prisma.user.delete({ where: { id } });
        if (!result) {
            return new Error(`userId: ${id} delete failure.`);
        }
        return { message: `userId: ${result.id} deleted successfully` };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        password_hash_service_1.PasswordHashService])
], UsersService);
//# sourceMappingURL=users.service.js.map