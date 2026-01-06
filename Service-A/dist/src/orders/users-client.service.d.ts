import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientKafka } from '@nestjs/microservices';
export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
}
export declare class UsersClientService implements OnModuleInit, OnModuleDestroy {
    private readonly userClient;
    private readonly configService;
    private isConnected;
    constructor(userClient: ClientKafka, configService: ConfigService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    getUserById(userId: string): Promise<User>;
    getUsersByIds(userIds: string[]): Promise<User[]>;
    getAllUsers(): Promise<User[]>;
}
