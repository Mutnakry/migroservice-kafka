import { CreateOrderItemDto } from './create-order-item.dto';
export declare class CreateOrderDto {
    userId: string;
    items: CreateOrderItemDto[];
    status?: 'pending' | 'processing' | 'completed' | 'cancelled';
}
