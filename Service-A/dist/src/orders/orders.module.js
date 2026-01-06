"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const microservices_1 = require("@nestjs/microservices");
const orders_controller_1 = require("./orders.controller");
const orders_service_1 = require("./orders.service");
const users_client_service_1 = require("./users-client.service");
const products_client_service_1 = require("./products-client.service");
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.registerAsync([
                {
                    name: 'USER_SERVICE',
                    imports: [config_1.ConfigModule],
                    useFactory: (configService) => ({
                        transport: microservices_1.Transport.KAFKA,
                        options: {
                            client: {
                                clientId: 'order-service-user-client',
                                brokers: [configService.get('KAFKA_BROKER') || 'localhost:9092'],
                                retry: {
                                    retries: 8,
                                    initialRetryTime: 100,
                                    multiplier: 2,
                                    maxRetryTime: 30000,
                                },
                            },
                            consumer: {
                                groupId: 'order-service-user-consumer',
                                retry: {
                                    retries: 8,
                                    initialRetryTime: 100,
                                    multiplier: 2,
                                    maxRetryTime: 30000,
                                },
                            },
                        },
                    }),
                    inject: [config_1.ConfigService],
                },
                {
                    name: 'PRODUCT_SERVICE',
                    imports: [config_1.ConfigModule],
                    useFactory: (configService) => ({
                        transport: microservices_1.Transport.KAFKA,
                        options: {
                            client: {
                                clientId: 'order-service-product-client',
                                brokers: [configService.get('KAFKA_BROKER') || 'localhost:9092'],
                                retry: {
                                    retries: 8,
                                    initialRetryTime: 100,
                                    multiplier: 2,
                                    maxRetryTime: 30000,
                                },
                            },
                            consumer: {
                                groupId: 'order-service-product-consumer',
                                retry: {
                                    retries: 8,
                                    initialRetryTime: 100,
                                    multiplier: 2,
                                    maxRetryTime: 30000,
                                },
                            },
                        },
                    }),
                    inject: [config_1.ConfigService],
                },
            ]),
        ],
        controllers: [orders_controller_1.OrdersController],
        providers: [orders_service_1.OrdersService, users_client_service_1.UsersClientService, products_client_service_1.ProductsClientService],
        exports: [orders_service_1.OrdersService],
    })
], OrdersModule);
//# sourceMappingURL=orders.module.js.map