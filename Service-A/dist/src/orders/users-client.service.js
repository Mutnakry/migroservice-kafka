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
exports.UsersClientService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const microservices_1 = require("@nestjs/microservices");
const rxjs_1 = require("rxjs");
const message_patterns_1 = require("../common/message-patterns");
let UsersClientService = class UsersClientService {
    constructor(userClient, configService) {
        this.userClient = userClient;
        this.configService = configService;
        this.isConnected = false;
    }
    async onModuleInit() {
        try {
            this.userClient.subscribeToResponseOf(message_patterns_1.MessagePatterns.GET_USER_BY_ID);
            this.userClient.subscribeToResponseOf(message_patterns_1.MessagePatterns.GET_USERS_BY_IDS);
            this.userClient.subscribeToResponseOf(message_patterns_1.MessagePatterns.GET_ALL_USERS);
            await this.userClient.connect();
            this.isConnected = true;
            console.log('✅ User Service Kafka client connected');
        }
        catch (error) {
            console.warn('⚠️  User Service Kafka client connection failed:', error.message);
            console.warn('   Service will continue, but Kafka features will be unavailable until Kafka is started.');
            this.isConnected = false;
        }
    }
    async onModuleDestroy() {
        try {
            if (this.isConnected) {
                await this.userClient.close();
            }
        }
        catch (error) {
        }
    }
    async getUserById(userId) {
        if (!this.isConnected) {
            throw new common_1.HttpException('Kafka is not connected. Please ensure Kafka is running: docker-compose up -d', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        try {
            console.log(`[UsersClientService] Sending Kafka request for user ID: ${userId}`);
            const response = await (0, rxjs_1.firstValueFrom)(this.userClient
                .send(message_patterns_1.MessagePatterns.GET_USER_BY_ID, { id: userId })
                .pipe((0, rxjs_1.timeout)({ first: 10000 }), (0, rxjs_1.catchError)((error) => {
                console.error(`[UsersClientService] Kafka error for user ${userId}:`, error.message);
                return (0, rxjs_1.throwError)(() => new common_1.HttpException(error.message || 'Failed to fetch user', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR));
            })));
            console.log(`[UsersClientService] Received response for user ${userId}:`, response ? 'Found' : 'Not found');
            if (!response || !response.id) {
                throw new common_1.HttpException(`User with ID ${userId} not found`, common_1.HttpStatus.NOT_FOUND);
            }
            return response;
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            console.error(`[UsersClientService] Unexpected error for user ${userId}:`, error);
            throw new common_1.HttpException(`Failed to fetch user: ${error.message}`, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getUsersByIds(userIds) {
        if (!this.isConnected) {
            throw new common_1.HttpException('Kafka is not connected. Please ensure Kafka is running: docker-compose up -d', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.userClient
                .send(message_patterns_1.MessagePatterns.GET_USERS_BY_IDS, { ids: userIds })
                .pipe((0, rxjs_1.timeout)({ first: 5000 }), (0, rxjs_1.catchError)((error) => {
                return (0, rxjs_1.throwError)(() => new common_1.HttpException(error.message || 'Failed to fetch users', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR));
            })));
            return response || [];
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(`Failed to fetch users: ${error.message}`, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getAllUsers() {
        if (!this.isConnected) {
            throw new common_1.HttpException('Kafka is not connected. Please ensure Kafka is running: docker-compose up -d', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.userClient
                .send(message_patterns_1.MessagePatterns.GET_ALL_USERS, {})
                .pipe((0, rxjs_1.timeout)({ first: 5000 }), (0, rxjs_1.catchError)((error) => {
                return (0, rxjs_1.throwError)(() => new common_1.HttpException(error.message || 'Failed to fetch users', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR));
            })));
            return response || [];
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(`Failed to fetch users: ${error.message}`, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.UsersClientService = UsersClientService;
exports.UsersClientService = UsersClientService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('USER_SERVICE')),
    __metadata("design:paramtypes", [microservices_1.ClientKafka,
        config_1.ConfigService])
], UsersClientService);
//# sourceMappingURL=users-client.service.js.map