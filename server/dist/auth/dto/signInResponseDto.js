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
exports.SignInResponseDto = exports.UserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class UserDto {
    id;
    username;
}
exports.UserDto = UserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The id of the user',
        example: 'clz16syr4000008l823652n2h',
    }),
    __metadata("design:type", String)
], UserDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The username of the user',
        example: 'test@test.com',
    }),
    __metadata("design:type", String)
], UserDto.prototype, "username", void 0);
class SignInResponseDto {
    accessToken;
    user;
}
exports.SignInResponseDto = SignInResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The access token for the user',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjbHoxNnN5cjQwMDAwMDhsODIzNjUybjJoIiwidXNlcm5hbWUiOiJ0ZXN0QHRlc3QuY29tIiwiaWF0IjoxNzIwNzc3Mjg0LCJleHAiOjE3MjA3NzcwODR9.5vB_3J-3X_7Y-ZzD-QYJ_4a_8Z-X_7Y-ZzD-QYJ_4a_8',
    }),
    __metadata("design:type", String)
], SignInResponseDto.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The user object', type: UserDto }),
    __metadata("design:type", UserDto)
], SignInResponseDto.prototype, "user", void 0);
//# sourceMappingURL=signInResponseDto.js.map