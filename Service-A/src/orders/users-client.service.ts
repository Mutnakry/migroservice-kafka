import { Injectable, HttpException, HttpStatus, Inject, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientKafka } from '@nestjs/microservices';
import { firstValueFrom, timeout, catchError, throwError } from 'rxjs';
import { MessagePatterns } from '../common/message-patterns';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

@Injectable()
export class UsersClientService implements OnModuleInit, OnModuleDestroy {
  private isConnected = false;

  constructor(
    @Inject('USER_SERVICE') private readonly userClient: ClientKafka,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    try {
      this.userClient.subscribeToResponseOf(MessagePatterns.GET_USER_BY_ID);
      this.userClient.subscribeToResponseOf(MessagePatterns.GET_USERS_BY_IDS);
      this.userClient.subscribeToResponseOf(MessagePatterns.GET_ALL_USERS);
      await this.userClient.connect();
      this.isConnected = true;
      console.log('✅ User Service Kafka client connected');
    } catch (error: any) {
      console.warn('⚠️  User Service Kafka client connection failed:', error.message);
      console.warn('   Service will continue, but Kafka features will be unavailable until Kafka is started.');
      this.isConnected = false;
    }
  }

  async onModuleDestroy() {
    try {
      if (this.isConnected) {
        await this.userClient.close();
      }
    } catch (error) {
      // Ignore errors on close
    }
  }

  async getUserById(userId: string): Promise<User> {
    if (!this.isConnected) {
      throw new HttpException(
        'Kafka is not connected. Please ensure Kafka is running: docker-compose up -d',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    try {
      console.log(`[UsersClientService] Sending Kafka request for user ID: ${userId}`);
      const response = await firstValueFrom(
        this.userClient
          .send(MessagePatterns.GET_USER_BY_ID, { id: userId })
          .pipe(
            timeout({ first: 10000 }),
            catchError((error) => {
              console.error(`[UsersClientService] Kafka error for user ${userId}:`, error.message);
              return throwError(() => new HttpException(
                error.message || 'Failed to fetch user',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
              ));
            }),
          ),
      );
      
      console.log(`[UsersClientService] Received response for user ${userId}:`, response ? 'Found' : 'Not found');
      
      if (!response || !response.id) {
        throw new HttpException(
          `User with ID ${userId} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      return response;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      console.error(`[UsersClientService] Unexpected error for user ${userId}:`, error);
      throw new HttpException(
        `Failed to fetch user: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getUsersByIds(userIds: string[]): Promise<User[]> {
    if (!this.isConnected) {
      throw new HttpException(
        'Kafka is not connected. Please ensure Kafka is running: docker-compose up -d',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    try {
      const response = await firstValueFrom(
        this.userClient
          .send(MessagePatterns.GET_USERS_BY_IDS, { ids: userIds })
          .pipe(
            timeout({ first: 5000 }),
            catchError((error) => {
              return throwError(() => new HttpException(
                error.message || 'Failed to fetch users',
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
        `Failed to fetch users: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getAllUsers(): Promise<User[]> {
    if (!this.isConnected) {
      throw new HttpException(
        'Kafka is not connected. Please ensure Kafka is running: docker-compose up -d',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    try {
      const response = await firstValueFrom(
        this.userClient
          .send(MessagePatterns.GET_ALL_USERS, {})
          .pipe(
            timeout({ first: 5000 }),
            catchError((error) => {
              return throwError(() => new HttpException(
                error.message || 'Failed to fetch users',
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
        `Failed to fetch users: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

