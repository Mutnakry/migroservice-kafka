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
exports.UsersKafkaController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const users_service_1 = require("./users.service");
const message_patterns_1 = require("../common/message-patterns");
let UsersKafkaController = class UsersKafkaController {
    constructor(usersService) {
        this.usersService = usersService;
    }
    async getUserById(data) {
        try {
            const userId = data?.id || (typeof data === 'string' ? data : null);
            if (!userId) {
                console.error('[UsersKafkaController] Missing user ID in payload:', JSON.stringify(data));
                return null;
            }
            console.log(`[UsersKafkaController] Looking up user: ${userId}`);
            const user = await this.usersService.findOne(userId);
            console.log(`[UsersKafkaController] Found user: ${user.id} - ${user.name}`);
            return {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt.toISOString(),
            };
        }
        catch (error) {
            if (error?.status === 404 || error?.statusCode === 404 || error?.name === 'NotFoundException') {
                console.log(`[UsersKafkaController] User not found: ${data?.id || 'unknown'}`);
                return null;
            }
            console.error('[UsersKafkaController] Error fetching user:', {
                message: error?.message,
                status: error?.status,
                payload: data,
            });
            return null;
        }
    }
    async getUsersByIds(data) {
        try {
            const users = await this.usersService.findByIds(data.ids || []);
            return users.map((user) => ({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt.toISOString(),
            }));
        }
        catch (error) {
            return [];
        }
    }
    async getAllUsers() {
        try {
            const users = await this.usersService.findAll();
            return users.map((user) => ({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt.toISOString(),
            }));
        }
        catch (error) {
            return [];
        }
    }
};
exports.UsersKafkaController = UsersKafkaController;
__decorate([
    (0, microservices_1.MessagePattern)(message_patterns_1.MessagePatterns.GET_USER_BY_ID),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersKafkaController.prototype, "getUserById", null);
__decorate([
    (0, microservices_1.MessagePattern)(message_patterns_1.MessagePatterns.GET_USERS_BY_IDS),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersKafkaController.prototype, "getUsersByIds", null);
__decorate([
    (0, microservices_1.MessagePattern)(message_patterns_1.MessagePatterns.GET_ALL_USERS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersKafkaController.prototype, "getAllUsers", null);
exports.UsersKafkaController = UsersKafkaController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersKafkaController);
//# sourceMappingURL=users-kafka.controller.js.map