import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersClientService } from './users-client.service';
import { ProductsClientService, Product } from './products-client.service';
import { Order, OrderItem as PrismaOrderItem } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface OrderWithItems {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersClientService: UsersClientService,
    private readonly productsClientService: ProductsClientService,
  ) {}

  private mapOrderToResponse(order: Order & { items: PrismaOrderItem[] }): OrderWithItems {
    return {
      id: order.id,
      userId: order.userId,
      items: order.items.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
      })),
      total: order.total,
      status: order.status as 'pending' | 'processing' | 'completed' | 'cancelled',
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  async findAll(): Promise<OrderWithItems[]> {
    const orders = await this.prisma.order.findMany({
      include: {
        items: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return orders.map((order) => this.mapOrderToResponse(order));
  }

  async findOne(id: string): Promise<OrderWithItems> {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
      },
    });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return this.mapOrderToResponse(order);
  }

  async findOneWithUser(id: string): Promise<OrderWithItems> {
    const order = await this.findOne(id);
    try {
      const user = await this.usersClientService.getUserById(order.userId);
      return {
        ...order,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      };
    } catch (error) {
      return order;
    }
  }

  async findAllWithUsers(): Promise<OrderWithItems[]> {
    const orders = await this.findAll();
    const userIds = [...new Set(orders.map((o) => o.userId))];

    try {
      const users = await this.usersClientService.getUsersByIds(userIds);
      const userMap = new Map(users.map((u) => [u.id, u]));

      return orders.map((order) => {
        const user = userMap.get(order.userId);
        return {
          ...order,
          user: user
            ? {
                id: user.id,
                name: user.name,
                email: user.email,
              }
            : undefined,
        };
      });
    } catch (error) {
      return orders;
    }
  }

  async findByUserId(userId: string): Promise<OrderWithItems[]> {
    const orders = await this.prisma.order.findMany({
      where: { userId },
      include: {
        items: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return orders.map((order) => this.mapOrderToResponse(order));
  }

  async findByUserIdWithUser(userId: string): Promise<OrderWithItems[]> {
    const orders = await this.findByUserId(userId);
    if (orders.length === 0) {
      return orders;
    }

    try {
      const user = await this.usersClientService.getUserById(userId);
      return orders.map((order) => ({
        ...order,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      }));
    } catch (error) {
      return orders;
    }
  }

  async findOneWithProducts(id: string): Promise<OrderWithItems> {
    const order = await this.findOne(id);
    const productIds = order.items.map((item) => item.productId);

    try {
      const products = await this.productsClientService.getProductsByIds(
        productIds,
      );
      const productMap = new Map(products.map((p) => [p.id, p]));

      return {
        ...order,
        items: order.items.map((item) => ({
          ...item,
          product: productMap.get(item.productId),
        })),
      };
    } catch (error) {
      return order;
    }
  }

  async findOneWithUserAndProducts(id: string): Promise<OrderWithItems> {
    const order = await this.findOneWithProducts(id);

    try {
      const user = await this.usersClientService.getUserById(order.userId);
      return {
        ...order,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      };
    } catch (error) {
      return order;
    }
  }

  async findAllWithProducts(): Promise<OrderWithItems[]> {
    const orders = await this.findAll();
    const allProductIds = [
      ...new Set(orders.flatMap((order) => order.items.map((item) => item.productId))),
    ];

    try {
      const products = await this.productsClientService.getProductsByIds(
        allProductIds,
      );
      const productMap = new Map(products.map((p) => [p.id, p]));

      return orders.map((order) => ({
        ...order,
        items: order.items.map((item) => ({
          ...item,
          product: productMap.get(item.productId),
        })),
      }));
    } catch (error) {
      return orders;
    }
  }

  async findAllWithUsersAndProducts(): Promise<OrderWithItems[]> {
    const orders = await this.findAllWithProducts();
    const userIds = [...new Set(orders.map((o) => o.userId))];

    try {
      const users = await this.usersClientService.getUsersByIds(userIds);
      const userMap = new Map(users.map((u) => [u.id, u]));

      return orders.map((order) => {
        const user = userMap.get(order.userId);
        return {
          ...order,
          user: user
            ? {
                id: user.id,
                name: user.name,
                email: user.email,
              }
            : undefined,
        };
      });
    } catch (error) {
      return orders;
    }
  }

  async create(createOrderDto: CreateOrderDto): Promise<OrderWithItems> {
    // Calculate total
    const total = createOrderDto.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    // Verify user exists
    try {
      await this.usersClientService.getUserById(createOrderDto.userId);
    } catch (error: any) {
      // If it's a NOT_FOUND error, convert to BadRequest for order creation
      if (error?.status === 404 || error?.statusCode === 404) {
        throw new BadRequestException(`User with ID ${createOrderDto.userId} not found`);
      }
      // Re-throw other errors
      throw error;
    }

    // Create order with items
    const order = await this.prisma.order.create({
      data: {
        userId: createOrderDto.userId,
        total,
        status: createOrderDto.status || 'pending',
        items: {
          create: createOrderDto.items.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return this.mapOrderToResponse(order);
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<OrderWithItems> {
    await this.findOne(id); // Check if exists

    const order = await this.prisma.order.update({
      where: { id },
      data: {
        status: updateOrderDto.status,
      },
      include: {
        items: true,
      },
    });

    return this.mapOrderToResponse(order);
  }

  async remove(id: string): Promise<OrderWithItems> {
    const order = await this.findOne(id);
    await this.prisma.order.delete({
      where: { id },
    });
    return order;
  }
}
