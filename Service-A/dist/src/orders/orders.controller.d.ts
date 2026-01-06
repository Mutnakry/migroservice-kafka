import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(createOrderDto: CreateOrderDto): Promise<{
        data: import("./orders.service").OrderWithItems;
    }>;
    findAll(includeUser?: string, includeProduct?: string): Promise<{
        data: import("./orders.service").OrderWithItems[];
        count: number;
    }>;
    findOne(id: string, includeUser?: string, includeProduct?: string): Promise<{
        data: import("./orders.service").OrderWithItems;
    }>;
    findByUserId(userId: string, includeUser?: string): Promise<{
        data: import("./orders.service").OrderWithItems[];
        count: number;
    }>;
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<{
        data: import("./orders.service").OrderWithItems;
    }>;
    patch(id: string, updateOrderDto: UpdateOrderDto): Promise<{
        data: import("./orders.service").OrderWithItems;
    }>;
    remove(id: string): Promise<{
        data: import("./orders.service").OrderWithItems;
    }>;
}
