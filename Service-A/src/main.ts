import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Connect to Kafka microservice
  const kafkaBroker = configService.get<string>('KAFKA_BROKER') || 'localhost:9092';

  try {
    app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'order-service',
          brokers: [kafkaBroker],
          retry: {
            retries: 8,
            initialRetryTime: 100,
            multiplier: 2,
            maxRetryTime: 30000,
          },
        },
        consumer: {
          groupId: 'order-service-consumer',
          retry: {
            retries: 8,
            initialRetryTime: 100,
            multiplier: 2,
            maxRetryTime: 30000,
          },
        },
        run: {
          autoCommit: false,
        },
      },
    });

    await app.startAllMicroservices().catch((error) => {
      if (error?.name?.includes('Kafka') || error?.message?.includes('Kafka')) {
        console.warn(`⚠️  Warning: Could not connect to Kafka at ${kafkaBroker}. Service will continue without Kafka.`);
        console.warn(`   Make sure Kafka is running: docker-compose up -d`);
      } else {
        throw error;
      }
    });
    console.log(`📨 Kafka microservice connected to: ${kafkaBroker}`);
  } catch (error: any) {
    if (error?.name?.includes('Kafka') || error?.message?.includes('Kafka')) {
      console.warn(`⚠️  Warning: Could not connect to Kafka at ${kafkaBroker}. Service will continue without Kafka.`);
      console.warn(`   Make sure Kafka is running: docker-compose up -d`);
    } else {
      throw error;
    }
  }

  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const port = configService.get<string>('PORT') || '4500';

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Order Service API')
    .setDescription('Order Service API documentation - Manages orders and communicates with User and Product services via Kafka')
    .setVersion('1.0')
    .addTag('orders', 'Order management endpoints')
    .addTag('health', 'Health check endpoints')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('v1/api', app, document);

  await app.listen(parseInt(port, 10));
  console.log(`🚀 Order Service (Service-A) is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation available at: http://localhost:${port}/v1/api`);
}
bootstrap();

