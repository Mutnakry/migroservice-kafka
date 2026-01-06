import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientKafka } from '@nestjs/microservices';
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    imageUrl?: string;
    createdAt: string;
}
export declare class ProductsClientService implements OnModuleInit, OnModuleDestroy {
    private readonly productClient;
    private readonly configService;
    private isConnected;
    constructor(productClient: ClientKafka, configService: ConfigService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    getProductById(productId: string): Promise<Product>;
    getProductsByIds(productIds: string[]): Promise<Product[]>;
    getAllProducts(): Promise<Product[]>;
}
