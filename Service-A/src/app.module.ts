import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrdersModule } from './orders/orders.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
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
    PrismaModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {}

