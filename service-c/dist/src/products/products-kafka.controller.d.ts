import { ProductsService } from './products.service';
export declare class ProductsKafkaController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    getProductById(data: {
        id: string;
    }): Promise<{
        id: string;
        name: string;
        description: string;
        price: number;
        category: string;
        stock: number;
        imageUrl: string;
        createdAt: string;
    }>;
    getProductsByIds(data: {
        ids: string[];
    }): Promise<{
        id: string;
        name: string;
        description: string;
        price: number;
        category: string;
        stock: number;
        imageUrl: string;
        createdAt: string;
    }[]>;
    getAllProducts(): Promise<{
        id: string;
        name: string;
        description: string;
        price: number;
        category: string;
        stock: number;
        imageUrl: string;
        createdAt: string;
    }[]>;
}
