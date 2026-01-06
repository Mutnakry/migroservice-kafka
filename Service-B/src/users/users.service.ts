import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Role, UserStatus, Currency } from '@prisma/client';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByIds(ids: string[]): Promise<User[]> {
    return this.prisma.user.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    // Hash password if provided
    let passwordHash = null;
    if (createUserDto.password) {
      passwordHash = await bcrypt.hash(createUserDto.password, 10);
    }

    try {
      return await this.prisma.user.create({
        data: {
          name: createUserDto.name,
          email: createUserDto.email,
          passwordHash,
          role: createUserDto.role || Role.USER,
          phoneNumber: createUserDto.phoneNumber,
          profileImage: createUserDto.profileImage,
          status: createUserDto.status || UserStatus.ACTIVE,
          walletCurrency: createUserDto.walletCurrency || Currency.USD,
        },
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        // Unique constraint violation
        throw new ConflictException('User with this email, phone number, or googleId already exists');
      }
      throw error;
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    // Hash password if provided
    let passwordHash = user.passwordHash;
    if (updateUserDto.password) {
      passwordHash = await bcrypt.hash(updateUserDto.password, 10);
    }

    try {
      return await this.prisma.user.update({
        where: { id },
        data: {
          name: updateUserDto.name,
          email: updateUserDto.email,
          passwordHash,
          role: updateUserDto.role,
          phoneNumber: updateUserDto.phoneNumber,
          profileImage: updateUserDto.profileImage,
          status: updateUserDto.status,
          walletCurrency: updateUserDto.walletCurrency,
          balance: updateUserDto.balance,
        },
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new ConflictException('User with this email, phone number, or googleId already exists');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<User> {
    const user = await this.findOne(id);
    await this.prisma.user.delete({
      where: { id },
    });
    return user;
  }
}

