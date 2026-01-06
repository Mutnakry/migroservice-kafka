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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const orders_service_1 = require("./orders.service");
const order_dto_1 = require("./dto/order.dto");
const create_order_dto_1 = require("./dto/create-order.dto");
const update_order_dto_1 = require("./dto/update-order.dto");
let OrdersController = class OrdersController {
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async create(createOrderDto) {
        return {
            data: await this.ordersService.create(createOrderDto),
        };
    }
    async findAll(includeUser, includeProduct) {
        if (includeUser === 'true' && includeProduct === 'true') {
            const orders = await this.ordersService.findAllWithUsersAndProducts();
            return {
                data: orders,
                count: orders.length,
            };
        }
        if (includeUser === 'true') {
            const orders = await this.ordersService.findAllWithUsers();
            return {
                data: orders,
                count: orders.length,
            };
        }
        if (includeProduct === 'true') {
            const orders = await this.ordersService.findAllWithProducts();
            return {
                data: orders,
                count: orders.length,
            };
        }
        const orders = await this.ordersService.findAll();
        return {
            data: orders,
            count: orders.length,
        };
    }
    async findOne(id, includeUser, includeProduct) {
        if (includeUser === 'true' && includeProduct === 'true') {
            return {
                data: await this.ordersService.findOneWithUserAndProducts(id),
            };
        }
        if (includeUser === 'true') {
            return {
                data: await this.ordersService.findOneWithUser(id),
            };
        }
        if (includeProduct === 'true') {
            return {
                data: await this.ordersService.findOneWithProducts(id),
            };
        }
        return {
            data: await this.ordersService.findOne(id),
        };
    }
    async findByUserId(userId, includeUser) {
        if (includeUser === 'true') {
            return {
                data: await this.ordersService.findByUserIdWithUser(userId),
                count: (await this.ordersService.findByUserIdWithUser(userId)).length,
            };
        }
        const orders = await this.ordersService.findByUserId(userId);
        return {
            data: orders,
            count: orders.length,
        };
    }
    async update(id, updateOrderDto) {
        return {
            data: await this.ordersService.update(id, updateOrderDto),
        };
    }
    async patch(id, updateOrderDto) {
        return {
            data: await this.ordersService.update(id, updateOrderDto),
        };
    }
    async remove(id) {
        return {
            data: await this.ordersService.remove(id),
        };
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new order' }),
    (0, swagger_1.ApiBody)({ type: create_order_dto_1.CreateOrderDto }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Order created successfully', type: order_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request - Invalid user or data' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_order_dto_1.CreateOrderDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all orders' }),
    (0, swagger_1.ApiQuery)({ name: 'includeUser', required: false, type: String, description: 'Include user information' }),
    (0, swagger_1.ApiQuery)({ name: 'includeProduct', required: false, type: String, description: 'Include product information' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of orders', type: order_dto_1.OrdersResponseDto }),
    __param(0, (0, common_1.Query)('includeUser')),
    __param(1, (0, common_1.Query)('includeProduct')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get order by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Order ID' }),
    (0, swagger_1.ApiQuery)({ name: 'includeUser', required: false, type: String, description: 'Include user information' }),
    (0, swagger_1.ApiQuery)({ name: 'includeProduct', required: false, type: String, description: 'Include product information' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Order details', type: order_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('includeUser')),
    __param(2, (0, common_1.Query)('includeProduct')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('user/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get orders by user ID' }),
    (0, swagger_1.ApiParam)({ name: 'userId', description: 'User ID' }),
    (0, swagger_1.ApiQuery)({ name: 'includeUser', required: false, type: String, description: 'Include user information' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of orders for the user', type: order_dto_1.OrdersResponseDto }),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Query)('includeUser')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "findByUserId", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update order (full update)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Order ID' }),
    (0, swagger_1.ApiBody)({ type: update_order_dto_1.UpdateOrderDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Order updated successfully', type: order_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_order_dto_1.UpdateOrderDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update order (partial update)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Order ID' }),
    (0, swagger_1.ApiBody)({ type: update_order_dto_1.UpdateOrderDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Order updated successfully', type: order_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_order_dto_1.UpdateOrderDto]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "patch", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete order' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Order ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Order deleted successfully', type: order_dto_1.OrderResponseDto }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Order not found' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "remove", null);
exports.OrdersController = OrdersController = __decorate([
    (0, swagger_1.ApiTags)('orders'),
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map