import { Injectable, HttpException, HttpStatus, Inject, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientKafka } from '@nestjs/microservices';
import { firstValueFrom, timeout, catchError, throwError } from 'rxjs';
import { MessagePatterns } from '../common/message-patterns';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl?: string;
  createdAt: string;
}

@Injectable()
export class ProductsClientService implements OnModuleInit, OnModuleDestroy {
  private isConnected = false;

  constructor(
    @Inject('PRODUCT_SERVICE') private readonly productClient: ClientKafka,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    try {
      this.productClient.subscribeToResponseOf(MessagePatterns.GET_PRODUCT_BY_ID);
      this.productClient.subscribeToResponseOf(MessagePatterns.GET_PRODUCTS_BY_IDS);
      this.productClient.subscribeToResponseOf(MessagePatterns.GET_ALL_PRODUCTS);
      await this.productClient.connect();
      this.isConnected = true;
      console.log('✅ Product Service Kafka client connected');
    } catch (error: any) {
      console.warn('⚠️  Product Service Kafka client connection failed:', error.message);
      console.warn('   Service will continue, but Kafka features will be unavailable until Kafka is started.');
      this.isConnected = false;
    }
  }

  async onModuleDestroy() {
    try {
      if (this.isConnected) {
        await this.productClient.close();
      }
    } catch (error) {
      // Ignore errors on close
    }
  }

  async getProductById(productId: string): Promise<Product> {
    if (!this.isConnected) {
      throw new HttpException(
        'Kafka is not connected. Please ensure Kafka is running: docker-compose up -d',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    try {
      const response = await firstValueFrom(
        this.productClient
          .send(MessagePatterns.GET_PRODUCT_BY_ID, { id: productId })
          .pipe(
            timeout({ first: 5000 }),
            catchError((error) => {
              return throwError(() => new HttpException(
                error.message || 'Failed to fetch product',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ));
            }),
          ),
      );
      if (!response) {
        throw new HttpException(
          `Product with ID ${productId} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      return response;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Failed to fetch product: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getProductsByIds(productIds: string[]): Promise<Product[]> {
    if (!this.isConnected) {
      throw new HttpException(
        'Kafka is not connected. Please ensure Kafka is running: docker-compose up -d',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    try {
      const response = await firstValueFrom(
        this.productClient
          .send(MessagePatterns.GET_PRODUCTS_BY_IDS, { ids: productIds })
          .pipe(
            timeout({ first: 5000 }),
            catchError((error) => {
              return throwError(() => new HttpException(
                error.message || 'Failed to fetch products',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ));
            }),
          ),
      );
      return response || [];
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Failed to fetch products: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getAllProducts(): Promise<Product[]> {
    if (!this.isConnected) {
      throw new HttpException(
        'Kafka is not connected. Please ensure Kafka is running: docker-compose up -d',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    try {
      const response = await firstValueFrom(
        this.productClient
          .send(MessagePatterns.GET_ALL_PRODUCTS, {})
          .pipe(
            timeout({ first: 5000 }),
            catchError((error) => {
              return throwError(() => new HttpException(
                error.message || 'Failed to fetch products',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ));
            }),
          ),
      );
      return response || [];
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Failed to fetch products: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

