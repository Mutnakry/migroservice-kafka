import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam, ApiBody } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { OrdersResponseDto, OrderResponseDto } from './dto/order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiBody({ type: CreateOrderDto })
  @ApiResponse({ status: 201, description: 'Order created successfully', type: OrderResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request - Invalid user or data' })
  async create(@Body() createOrderDto: CreateOrderDto) {
    return {
      data: await this.ordersService.create(createOrderDto),
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get all orders' })
  @ApiQuery({ name: 'includeUser', required: false, type: String, description: 'Include user information' })
  @ApiQuery({ name: 'includeProduct', required: false, type: String, description: 'Include product information' })
  @ApiResponse({ status: 200, description: 'List of orders', type: OrdersResponseDto })
  async findAll(
    @Query('includeUser') includeUser?: string,
    @Query('includeProduct') includeProduct?: string,
  ) {
    if (includeUser === 'true' && includeProduct === 'true') {
      const orders = await this.ordersService.findAllWithUsersAndProducts();
      return {
        data: orders,
        count: orders.length,
      };
    }
    if (includeUser === 'true') {
      const orders = await this.ordersService.findAllWithUsers();
      return {
        data: orders,
        count: orders.length,
      };
    }
    if (includeProduct === 'true') {
      const orders = await this.ordersService.findAllWithProducts();
      return {
        data: orders,
        count: orders.length,
      };
    }
    const orders = await this.ordersService.findAll();
    return {
      data: orders,
      count: orders.length,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiQuery({ name: 'includeUser', required: false, type: String, description: 'Include user information' })
  @ApiQuery({ name: 'includeProduct', required: false, type: String, description: 'Include product information' })
  @ApiResponse({ status: 200, description: 'Order details', type: OrderResponseDto })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async findOne(
    @Param('id') id: string,
    @Query('includeUser') includeUser?: string,
    @Query('includeProduct') includeProduct?: string,
  ) {
    if (includeUser === 'true' && includeProduct === 'true') {
      return {
        data: await this.ordersService.findOneWithUserAndProducts(id),
      };
    }
    if (includeUser === 'true') {
      return {
        data: await this.ordersService.findOneWithUser(id),
      };
    }
    if (includeProduct === 'true') {
      return {
        data: await this.ordersService.findOneWithProducts(id),
      };
    }
    return {
      data: await this.ordersService.findOne(id),
    };
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get orders by user ID' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiQuery({ name: 'includeUser', required: false, type: String, description: 'Include user information' })
  @ApiResponse({ status: 200, description: 'List of orders for the user', type: OrdersResponseDto })
  async findByUserId(
    @Param('userId') userId: string,
    @Query('includeUser') includeUser?: string,
  ) {
    if (includeUser === 'true') {
      return {
        data: await this.ordersService.findByUserIdWithUser(userId),
        count: (await this.ordersService.findByUserIdWithUser(userId)).length,
      };
    }
    const orders = await this.ordersService.findByUserId(userId);
    return {
      data: orders,
      count: orders.length,
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update order (full update)' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiBody({ type: UpdateOrderDto })
  @ApiResponse({ status: 200, description: 'Order updated successfully', type: OrderResponseDto })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return {
      data: await this.ordersService.update(id, updateOrderDto),
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update order (partial update)' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiBody({ type: UpdateOrderDto })
  @ApiResponse({ status: 200, description: 'Order updated successfully', type: OrderResponseDto })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async patch(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return {
      data: await this.ordersService.update(id, updateOrderDto),
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete order' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ status: 200, description: 'Order deleted successfully', type: OrderResponseDto })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async remove(@Param('id') id: string) {
    return {
      data: await this.ordersService.remove(id),
    };
  }
}

