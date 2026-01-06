import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProductsService } from './products.service';
import { MessagePatterns } from '../common/message-patterns';

@Controller()
export class ProductsKafkaController {
  constructor(private readonly productsService: ProductsService) {}

  @MessagePattern(MessagePatterns.GET_PRODUCT_BY_ID)
  async getProductById(@Payload() data: { id: string }) {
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
    } catch (error) {
      return null;
    }
  }

  @MessagePattern(MessagePatterns.GET_PRODUCTS_BY_IDS)
  async getProductsByIds(@Payload() data: { ids: string[] }) {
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
    } catch (error) {
      return [];
    }
  }

  @MessagePattern(MessagePatterns.GET_ALL_PRODUCTS)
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
    } catch (error) {
      return [];
    }
  }
}

