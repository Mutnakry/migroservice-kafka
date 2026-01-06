import { PrismaService } from '../prisma/prisma.service';
import { UsersClientService } from './users-client.service';
import { ProductsClientService, Product } from './products-client.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export interface OrderItem {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    product?: Product;
}
export interface OrderWithItems {
    id: string;
    userId: string;
    items: OrderItem[];
    total: number;
    status: 'pending' | 'processing' | 'completed' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
    user?: {
        id: string;
        name: string;
        email: string;
    };
}
export declare class OrdersService {
    private readonly prisma;
    private readonly usersClientService;
    private readonly productsClientService;
    constructor(prisma: PrismaService, usersClientService: UsersClientService, productsClientService: ProductsClientService);
    private mapOrderToResponse;
    findAll(): Promise<OrderWithItems[]>;
    findOne(id: string): Promise<OrderWithItems>;
    findOneWithUser(id: string): Promise<OrderWithItems>;
    findAllWithUsers(): Promise<OrderWithItems[]>;
    findByUserId(userId: string): Promise<OrderWithItems[]>;
    findByUserIdWithUser(userId: string): Promise<OrderWithItems[]>;
    findOneWithProducts(id: string): Promise<OrderWithItems>;
    findOneWithUserAndProducts(id: string): Promise<OrderWithItems>;
    findAllWithProducts(): Promise<OrderWithItems[]>;
    findAllWithUsersAndProducts(): Promise<OrderWithItems[]>;
    create(createOrderDto: CreateOrderDto): Promise<OrderWithItems>;
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<OrderWithItems>;
    remove(id: string): Promise<OrderWithItems>;
}
