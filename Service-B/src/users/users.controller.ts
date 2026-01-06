import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UsersResponseDto, UserResponseDto } from './dto/user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully', type: UserResponseDto })
  @ApiResponse({ status: 409, description: 'User already exists' })
  async create(@Body() createUserDto: CreateUserDto) {
    return {
      data: await this.usersService.create(createUserDto),
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'List of users', type: UsersResponseDto })
  async findAll() {
    const users = await this.usersService.findAll();
    return {
      data: users,
      count: users.length,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiResponse({ status: 200, description: 'User details', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findOne(@Param('id') id: string) {
    return {
      data: await this.usersService.findOne(id),
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user (full update)' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'User updated successfully', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 409, description: 'Conflict with existing data' })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return {
      data: await this.usersService.update(id, updateUserDto),
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update user (partial update)' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiBody({ type: UpdateUserDto })
  @ApiResponse({ status: 200, description: 'User updated successfully', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 409, description: 'Conflict with existing data' })
  async patch(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return {
      data: await this.usersService.update(id, updateUserDto),
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  @ApiParam({ name: 'id', description: 'User ID' })
  @ApiResponse({ status: 200, description: 'User deleted successfully', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  async remove(@Param('id') id: string) {
    return {
      data: await this.usersService.remove(id),
    };
  }

  @Get('batch/ids')
  @ApiOperation({ summary: 'Get users by IDs (batch)' })
  @ApiQuery({ name: 'ids', description: 'Comma-separated user IDs', example: 'id1,id2,id3' })
  @ApiResponse({ status: 200, description: 'List of users', type: UsersResponseDto })
  async findByIds(@Query('ids') ids: string) {
    const idArray = ids ? ids.split(',') : [];
    const users = await this.usersService.findByIds(idArray);
    return {
      data: users,
      count: users.length,
    };
  }
}

