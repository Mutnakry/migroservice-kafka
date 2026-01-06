export declare class ProductDto {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    imageUrl?: string;
    createdAt: Date;
}
export declare class ProductsResponseDto {
    data: ProductDto[];
    count: number;
}
export declare class ProductResponseDto {
    data: ProductDto;
}
