import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(createProductDto: CreateProductDto): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    findAll(category?: string, search?: string): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        count: number;
    }>;
    findOne(id: string): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    findByIds(ids: string): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        count: number;
    }>;
    findByCategory(category: string): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        count: number;
    }>;
    update(id: string, updateProductDto: UpdateProductDto): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    patch(id: string, updateProductDto: UpdateProductDto): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    remove(id: string): Promise<{
        data: {
            id: string;
            name: string;
            description: string;
            price: number;
            category: string;
            stock: number;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
}
