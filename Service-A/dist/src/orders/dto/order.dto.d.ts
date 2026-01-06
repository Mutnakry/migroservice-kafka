export declare class OrderItemDto {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    product?: any;
}
export declare class OrderDto {
    id: string;
    userId: string;
    items: OrderItemDto[];
    total: number;
    status: string;
    createdAt: Date;
    user?: {
        id: string;
        name: string;
        email: string;
    };
}
export declare class OrdersResponseDto {
    data: OrderDto[];
    count: number;
}
export declare class OrderResponseDto {
    data: OrderDto;
}
