import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { UsersClientService } from './users-client.service';
import { ProductsClientService } from './products-client.service';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'USER_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.KAFKA,
          options: {
            client: {
              clientId: 'order-service-user-client',
              brokers: [configService.get<string>('KAFKA_BROKER') || 'localhost:9092'],
              retry: {
                retries: 8,
                initialRetryTime: 100,
                multiplier: 2,
                maxRetryTime: 30000,
              },
            },
            consumer: {
              groupId: 'order-service-user-consumer',
              retry: {
                retries: 8,
                initialRetryTime: 100,
                multiplier: 2,
                maxRetryTime: 30000,
              },
            },
          },
        }),
        inject: [ConfigService],
      },
      {
        name: 'PRODUCT_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.KAFKA,
          options: {
            client: {
              clientId: 'order-service-product-client',
              brokers: [configService.get<string>('KAFKA_BROKER') || 'localhost:9092'],
              retry: {
                retries: 8,
                initialRetryTime: 100,
                multiplier: 2,
                maxRetryTime: 30000,
              },
            },
            consumer: {
              groupId: 'order-service-product-consumer',
              retry: {
                retries: 8,
                initialRetryTime: 100,
                multiplier: 2,
                maxRetryTime: 30000,
              },
            },
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  controllers: [OrdersController],
  providers: [OrdersService, UsersClientService, ProductsClientService],
  exports: [OrdersService],
})
export class OrdersModule {}

