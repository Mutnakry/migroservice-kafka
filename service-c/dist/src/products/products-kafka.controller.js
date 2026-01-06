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
exports.ProductsKafkaController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const products_service_1 = require("./products.service");
const message_patterns_1 = require("../common/message-patterns");
let ProductsKafkaController = class ProductsKafkaController {
    constructor(productsService) {
        this.productsService = productsService;
    }
    async getProductById(data) {
        try {
            const product = await this.productsService.findOne(data.id);
            return {
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                category: product.category,
                stock: product.stock,
                imageUrl: product.imageUrl,
                createdAt: product.createdAt.toISOString(),
            };
        }
        catch (error) {
            return null;
        }
    }
    async getProductsByIds(data) {
        try {
            const products = await this.productsService.findByIds(data.ids || []);
            return products.map((product) => ({
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                category: product.category,
                stock: product.stock,
                imageUrl: product.imageUrl,
                createdAt: product.createdAt.toISOString(),
            }));
        }
        catch (error) {
            return [];
        }
    }
    async getAllProducts() {
        try {
            const products = await this.productsService.findAll();
            return products.map((product) => ({
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                category: product.category,
                stock: product.stock,
                imageUrl: product.imageUrl,
                createdAt: product.createdAt.toISOString(),
            }));
        }
        catch (error) {
            return [];
        }
    }
};
exports.ProductsKafkaController = ProductsKafkaController;
__decorate([
    (0, microservices_1.MessagePattern)(message_patterns_1.MessagePatterns.GET_PRODUCT_BY_ID),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductsKafkaController.prototype, "getProductById", null);
__decorate([
    (0, microservices_1.MessagePattern)(message_patterns_1.MessagePatterns.GET_PRODUCTS_BY_IDS),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductsKafkaController.prototype, "getProductsByIds", null);
__decorate([
    (0, microservices_1.MessagePattern)(message_patterns_1.MessagePatterns.GET_ALL_PRODUCTS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductsKafkaController.prototype, "getAllProducts", null);
exports.ProductsKafkaController = ProductsKafkaController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [products_service_1.ProductsService])
], ProductsKafkaController);
//# sourceMappingURL=products-kafka.controller.js.map