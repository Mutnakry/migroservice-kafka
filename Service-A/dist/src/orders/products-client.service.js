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
exports.ProductsClientService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const microservices_1 = require("@nestjs/microservices");
const rxjs_1 = require("rxjs");
const message_patterns_1 = require("../common/message-patterns");
let ProductsClientService = class ProductsClientService {
    constructor(productClient, configService) {
        this.productClient = productClient;
        this.configService = configService;
        this.isConnected = false;
    }
    async onModuleInit() {
        try {
            this.productClient.subscribeToResponseOf(message_patterns_1.MessagePatterns.GET_PRODUCT_BY_ID);
            this.productClient.subscribeToResponseOf(message_patterns_1.MessagePatterns.GET_PRODUCTS_BY_IDS);
            this.productClient.subscribeToResponseOf(message_patterns_1.MessagePatterns.GET_ALL_PRODUCTS);
            await this.productClient.connect();
            this.isConnected = true;
            console.log('✅ Product Service Kafka client connected');
        }
        catch (error) {
            console.warn('⚠️  Product Service Kafka client connection failed:', error.message);
            console.warn('   Service will continue, but Kafka features will be unavailable until Kafka is started.');
            this.isConnected = false;
        }
    }
    async onModuleDestroy() {
        try {
            if (this.isConnected) {
                await this.productClient.close();
            }
        }
        catch (error) {
        }
    }
    async getProductById(productId) {
        if (!this.isConnected) {
            throw new common_1.HttpException('Kafka is not connected. Please ensure Kafka is running: docker-compose up -d', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.productClient
                .send(message_patterns_1.MessagePatterns.GET_PRODUCT_BY_ID, { id: productId })
                .pipe((0, rxjs_1.timeout)({ first: 5000 }), (0, rxjs_1.catchError)((error) => {
                return (0, rxjs_1.throwError)(() => new common_1.HttpException(error.message || 'Failed to fetch product', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR));
            })));
            if (!response) {
                throw new common_1.HttpException(`Product with ID ${productId} not found`, common_1.HttpStatus.NOT_FOUND);
            }
            return response;
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(`Failed to fetch product: ${error.message}`, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getProductsByIds(productIds) {
        if (!this.isConnected) {
            throw new common_1.HttpException('Kafka is not connected. Please ensure Kafka is running: docker-compose up -d', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.productClient
                .send(message_patterns_1.MessagePatterns.GET_PRODUCTS_BY_IDS, { ids: productIds })
                .pipe((0, rxjs_1.timeout)({ first: 5000 }), (0, rxjs_1.catchError)((error) => {
                return (0, rxjs_1.throwError)(() => new common_1.HttpException(error.message || 'Failed to fetch products', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR));
            })));
            return response || [];
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(`Failed to fetch products: ${error.message}`, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getAllProducts() {
        if (!this.isConnected) {
            throw new common_1.HttpException('Kafka is not connected. Please ensure Kafka is running: docker-compose up -d', common_1.HttpStatus.SERVICE_UNAVAILABLE);
        }
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.productClient
                .send(message_patterns_1.MessagePatterns.GET_ALL_PRODUCTS, {})
                .pipe((0, rxjs_1.timeout)({ first: 5000 }), (0, rxjs_1.catchError)((error) => {
                return (0, rxjs_1.throwError)(() => new common_1.HttpException(error.message || 'Failed to fetch products', error.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR));
            })));
            return response || [];
        }
        catch (error) {
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(`Failed to fetch products: ${error.message}`, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.ProductsClientService = ProductsClientService;
exports.ProductsClientService = ProductsClientService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('PRODUCT_SERVICE')),
    __metadata("design:paramtypes", [microservices_1.ClientKafka,
        config_1.ConfigService])
], ProductsClientService);
//# sourceMappingURL=products-client.service.js.map