import { ApiProperty } from '@nestjs/swagger';

export class ProductDto {
  @ApiProperty({ example: '724258c7-c0ab-420f-bc41-fd34aa914727' })
  id: string;

  @ApiProperty({ example: 'Laptop' })
  name: string;

  @ApiProperty({ example: 'High-performance laptop with 16GB RAM and 512GB SSD' })
  description: string;

  @ApiProperty({ example: 999.99 })
  price: number;

  @ApiProperty({ example: 'Electronics' })
  category: string;

  @ApiProperty({ example: 50 })
  stock: number;

  @ApiProperty({ example: 'https://example.com/images/laptop.jpg', required: false })
  imageUrl?: string;

  @ApiProperty({ example: '2024-01-10T10:00:00.000Z' })
  createdAt: Date;
}

export class ProductsResponseDto {
  @ApiProperty({ type: [ProductDto] })
  data: ProductDto[];

  @ApiProperty({ example: 10 })
  count: number;
}

export class ProductResponseDto {
  @ApiProperty({ type: ProductDto })
  data: ProductDto;
}

