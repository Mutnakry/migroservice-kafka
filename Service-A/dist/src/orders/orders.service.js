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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const users_client_service_1 = require("./users-client.service");
const products_client_service_1 = require("./products-client.service");
let OrdersService = class OrdersService {
    constructor(prisma, usersClientService, productsClientService) {
        this.prisma = prisma;
        this.usersClientService = usersClientService;
        this.productsClientService = productsClientService;
    }
    mapOrderToResponse(order) {
        return {
            id: order.id,
            userId: order.userId,
            items: order.items.map((item) => ({
                productId: item.productId,
                productName: item.productName,
                quantity: item.quantity,
                price: item.price,
            })),
            total: order.total,
            status: order.status,
            createdAt: order.createdAt,
            updatedAt: order.updatedAt,
        };
    }
    async findAll() {
        const orders = await this.prisma.order.findMany({
            include: {
                items: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
        return orders.map((order) => this.mapOrderToResponse(order));
    }
    async findOne(id) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: {
                items: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException(`Order with ID ${id} not found`);
        }
        return this.mapOrderToResponse(order);
    }
    async findOneWithUser(id) {
        const order = await this.findOne(id);
        try {
            const user = await this.usersClientService.getUserById(order.userId);
            return {
                ...order,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
            };
        }
        catch (error) {
            return order;
        }
    }
    async findAllWithUsers() {
        const orders = await this.findAll();
        const userIds = [...new Set(orders.map((o) => o.userId))];
        try {
            const users = await this.usersClientService.getUsersByIds(userIds);
            const userMap = new Map(users.map((u) => [u.id, u]));
            return orders.map((order) => {
                const user = userMap.get(order.userId);
                return {
                    ...order,
                    user: user
                        ? {
                            id: user.id,
                            name: user.name,
                            email: user.email,
                        }
                        : undefined,
                };
            });
        }
        catch (error) {
            return orders;
        }
    }
    async findByUserId(userId) {
        const orders = await this.prisma.order.findMany({
            where: { userId },
            include: {
                items: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
        return orders.map((order) => this.mapOrderToResponse(order));
    }
    async findByUserIdWithUser(userId) {
        const orders = await this.findByUserId(userId);
        if (orders.length === 0) {
            return orders;
        }
        try {
            const user = await this.usersClientService.getUserById(userId);
            return orders.map((order) => ({
                ...order,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
            }));
        }
        catch (error) {
            return orders;
        }
    }
    async findOneWithProducts(id) {
        const order = await this.findOne(id);
        const productIds = order.items.map((item) => item.productId);
        try {
            const products = await this.productsClientService.getProductsByIds(productIds);
            const productMap = new Map(products.map((p) => [p.id, p]));
            return {
                ...order,
                items: order.items.map((item) => ({
                    ...item,
                    product: productMap.get(item.productId),
                })),
            };
        }
        catch (error) {
            return order;
        }
    }
    async findOneWithUserAndProducts(id) {
        const order = await this.findOneWithProducts(id);
        try {
            const user = await this.usersClientService.getUserById(order.userId);
            return {
                ...order,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
            };
        }
        catch (error) {
            return order;
        }
    }
    async findAllWithProducts() {
        const orders = await this.findAll();
        const allProductIds = [
            ...new Set(orders.flatMap((order) => order.items.map((item) => item.productId))),
        ];
        try {
            const products = await this.productsClientService.getProductsByIds(allProductIds);
            const productMap = new Map(products.map((p) => [p.id, p]));
            return orders.map((order) => ({
                ...order,
                items: order.items.map((item) => ({
                    ...item,
                    product: productMap.get(item.productId),
                })),
            }));
        }
        catch (error) {
            return orders;
        }
    }
    async findAllWithUsersAndProducts() {
        const orders = await this.findAllWithProducts();
        const userIds = [...new Set(orders.map((o) => o.userId))];
        try {
            const users = await this.usersClientService.getUsersByIds(userIds);
            const userMap = new Map(users.map((u) => [u.id, u]));
            return orders.map((order) => {
                const user = userMap.get(order.userId);
                return {
                    ...order,
                    user: user
                        ? {
                            id: user.id,
                            name: user.name,
                            email: user.email,
                        }
                        : undefined,
                };
            });
        }
        catch (error) {
            return orders;
        }
    }
    async create(createOrderDto) {
        const total = createOrderDto.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        try {
            await this.usersClientService.getUserById(createOrderDto.userId);
        }
        catch (error) {
            if (error?.status === 404 || error?.statusCode === 404) {
                throw new common_1.BadRequestException(`User with ID ${createOrderDto.userId} not found`);
            }
            throw error;
        }
        const order = await this.prisma.order.create({
            data: {
                userId: createOrderDto.userId,
                total,
                status: createOrderDto.status || 'pending',
                items: {
                    create: createOrderDto.items.map((item) => ({
                        productId: item.productId,
                        productName: item.productName,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                },
            },
            include: {
                items: true,
            },
        });
        return this.mapOrderToResponse(order);
    }
    async update(id, updateOrderDto) {
        await this.findOne(id);
        const order = await this.prisma.order.update({
            where: { id },
            data: {
                status: updateOrderDto.status,
            },
            include: {
                items: true,
            },
        });
        return this.mapOrderToResponse(order);
    }
    async remove(id) {
        const order = await this.findOne(id);
        await this.prisma.order.delete({
            where: { id },
        });
        return order;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        users_client_service_1.UsersClientService,
        products_client_service_1.ProductsClientService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map