import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, ValidateNested, IsEnum, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateOrderItemDto } from './create-order-item.dto';

export class CreateOrderDto {
  @ApiProperty({ example: '3a88bf6f-3f0b-45c9-9dfe-5885b5589642' })
  @IsString()
  userId: string;

  @ApiProperty({ type: [CreateOrderItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];

  @ApiProperty({ example: 'pending', enum: ['pending', 'processing', 'completed', 'cancelled'], default: 'pending' })
  @IsEnum(['pending', 'processing', 'completed', 'cancelled'])
  status?: 'pending' | 'processing' | 'completed' | 'cancelled';
}

