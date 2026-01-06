import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersKafkaController } from './users-kafka.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController, UsersKafkaController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}

