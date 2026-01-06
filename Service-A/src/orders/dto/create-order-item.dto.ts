import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, Min } from 'class-validator';

export class CreateOrderItemDto {
  @ApiProperty({ example: '724258c7-c0ab-420f-bc41-fd34aa914727' })
  @IsString()
  productId: string;

  @ApiProperty({ example: 'Laptop' })
  @IsString()
  productName: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 999.99 })
  @IsNumber()
  @Min(0)
  price: number;
}

