import { ApiProperty } from '@nestjs/swagger';

export class OrderItemDto {
  @ApiProperty({ example: '724258c7-c0ab-420f-bc41-fd34aa914727' })
  productId: string;

  @ApiProperty({ example: 'Laptop' })
  productName: string;

  @ApiProperty({ example: 1 })
  quantity: number;

  @ApiProperty({ example: 999.99 })
  price: number;

  @ApiProperty({ required: false })
  product?: any;
}

export class OrderDto {
  @ApiProperty({ example: '9b5d4d23-92c6-4ae3-9108-40c606440560' })
  id: string;

  @ApiProperty({ example: '3a88bf6f-3f0b-45c9-9dfe-5885b5589642' })
  userId: string;

  @ApiProperty({ type: [OrderItemDto] })
  items: OrderItemDto[];

  @ApiProperty({ example: 1059.97 })
  total: number;

  @ApiProperty({ example: 'completed', enum: ['pending', 'processing', 'completed', 'cancelled'] })
  status: string;

  @ApiProperty({ example: '2024-01-20T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ required: false })
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export class OrdersResponseDto {
  @ApiProperty({ type: [OrderDto] })
  data: OrderDto[];

  @ApiProperty({ example: 5 })
  count: number;
}

export class OrderResponseDto {
  @ApiProperty({ type: OrderDto })
  data: OrderDto;
}

