import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsKafkaController } from './products-kafka.controller';
import { ProductsService } from './products.service';

@Module({
  controllers: [ProductsController, ProductsKafkaController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}

