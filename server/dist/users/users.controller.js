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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_user_dto_1 = require("./dto/create-user.dto");
const update_user_dto_1 = require("./dto/update-user.dto");
const users_service_1 = require("./users.service");
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    omitPassword(object) {
        const { password: _password, ...userWithoutPassword } = object;
        return userWithoutPassword;
    }
    async create(createUserDto) {
        const result = await this.usersService.create(createUserDto);
        if (result instanceof Error) {
            throw new common_1.HttpException(result.message, common_1.HttpStatus.BAD_REQUEST);
        }
        return this.omitPassword(result);
    }
    findAll() {
        return this.usersService
            .findAll()
            .then((users) => users.map((user) => this.omitPassword(user)));
    }
    async findOne(id) {
        const user = await this.usersService.findById(id);
        if (user instanceof Error) {
            throw new common_1.HttpException(user.message, common_1.HttpStatus.NOT_FOUND);
        }
        return this.omitPassword(user);
    }
    async update(id, updateUserDto) {
        const result = await this.usersService.update(id, updateUserDto);
        if (result instanceof Error) {
            throw new common_1.HttpException(result.message, common_1.HttpStatus.NOT_FOUND);
        }
        return this.omitPassword(result);
    }
    async remove(id) {
        const result = await this.usersService.remove(id);
        if (result instanceof Error) {
            throw new common_1.HttpException(result.message, common_1.HttpStatus.NOT_FOUND);
        }
        return result;
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new user' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The user has been successfully created.',
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request.' }),
    (0, swagger_1.ApiBody)({
        description: 'Add a new user',
        type: create_user_dto_1.CreateUserDto,
        examples: {
            'Create User': {
                summary: 'Create a new user',
                value: {
                    name: 'amr',
                    email: 'amr@mail.com',
                    password: 'A1#po!q2A',
                    country: 'egypt',
                    phone: '0123456123',
                    role: 'ADMIN',
                    dob: '1985-01-01',
                },
            },
        },
    }),
    __param(0, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all users' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns all users.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a user by id' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns the user.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'User not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'The ID of the user to retrieve',
        required: true,
        type: String,
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a user by id' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The user has been successfully updated.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'User not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'The ID of the user to update',
        required: true,
        type: String,
    }),
    (0, swagger_1.ApiBody)({
        description: 'Update user details',
        type: update_user_dto_1.UpdateUserDto,
        examples: {
            'Update User': {
                summary: 'Update an existing user',
                value: {
                    name: 'amr',
                    email: 'amr@mail.com',
                    password: 'A1#po!q2A',
                    country: 'egypt',
                    phone: '0123456123',
                    role: 'ADMIN',
                    dob: '1985-01-01',
                },
            },
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_dto_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a user by id' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The user has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'User not found.' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        description: 'The ID of the user to delete',
        required: true,
        type: String,
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "remove", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('Users'),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersController);
//# sourceMappingURL=users.controller.js.map