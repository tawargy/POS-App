"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordHashService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcryptjs");
let PasswordHashService = class PasswordHashService {
    saltRounds = 10;
    getSaltRounds() {
        return this.saltRounds;
    }
    async hashPassword(password) {
        if (!password) {
            return new Error('Password cannot be empty');
        }
        if (typeof password !== 'string') {
            return new Error('Password must be a string');
        }
        if (password.length < 8) {
            return new Error('Password must be at least 8 characters long');
        }
        try {
            const salt = await bcrypt.genSalt(this.saltRounds);
            if (!salt) {
                return new Error('Failed to generate salt');
            }
            const hashedPassword = await bcrypt.hash(password, salt);
            return hashedPassword;
        }
        catch (error) {
            const errorMessage = typeof error === 'object' && error !== null && 'message' in error
                ? error.message
                : String(error);
            return new Error(`Error hashing password: ${errorMessage}`);
        }
    }
    async comparePasswords(password, hashedPassword) {
        try {
            if (typeof bcrypt.compare !== 'function') {
                throw new Error('bcrypt.compare is not a function');
            }
            return await bcrypt.compare(password, hashedPassword);
        }
        catch (error) {
            const errorMessage = typeof error === 'object' && error !== null && 'message' in error
                ? error.message
                : String(error);
            throw new Error(`Error comparing passwords: ${errorMessage}`);
        }
    }
};
exports.PasswordHashService = PasswordHashService;
exports.PasswordHashService = PasswordHashService = __decorate([
    (0, common_1.Injectable)()
], PasswordHashService);
//# sourceMappingURL=password-hash.service.js.map