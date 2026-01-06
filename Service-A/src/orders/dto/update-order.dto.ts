import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional } from 'class-validator';

export class UpdateOrderDto {
  @ApiProperty({ example: 'processing', enum: ['pending', 'processing', 'completed', 'cancelled'], required: false })
  @IsEnum(['pending', 'processing', 'completed', 'cancelled'])
  @IsOptional()
  status?: 'pending' | 'processing' | 'completed' | 'cancelled';
}

