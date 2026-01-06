"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const swagger_1 = require("@nestjs/swagger");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const kafkaBroker = configService.get('KAFKA_BROKER') || 'localhost:9092';
    try {
        app.connectMicroservice({
            transport: microservices_1.Transport.KAFKA,
            options: {
                client: {
                    clientId: 'product-service',
                    brokers: [kafkaBroker],
                    retry: {
                        retries: 8,
                        initialRetryTime: 100,
                        multiplier: 2,
                        maxRetryTime: 30000,
                    },
                },
                consumer: {
                    groupId: 'product-service-consumer',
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
            }
            else {
                throw error;
            }
        });
        console.log(`📨 Kafka microservice connected to: ${kafkaBroker}`);
    }
    catch (error) {
        if (error?.name?.includes('Kafka') || error?.message?.includes('Kafka')) {
            console.warn(`⚠️  Warning: Could not connect to Kafka at ${kafkaBroker}. Service will continue without Kafka.`);
            console.warn(`   Make sure Kafka is running: docker-compose up -d`);
        }
        else {
            throw error;
        }
    }
    app.enableCors();
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const port = configService.get('PORT') || '4502';
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Product Service API')
        .setDescription('Product Service API documentation - Manages products and provides product data to other services via Kafka')
        .setVersion('1.0')
        .addTag('products', 'Product management endpoints')
        .addTag('health', 'Health check endpoints')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('v1/api', app, document);
    await app.listen(parseInt(port, 10));
    console.log(`🚀 Product Service (Service-C) is running on: http://localhost:${port}`);
    console.log(`📚 Swagger documentation available at: http://localhost:${port}/v1/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map