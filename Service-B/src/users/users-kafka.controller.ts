import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { MessagePatterns } from '../common/message-patterns';

@Controller()
export class UsersKafkaController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern(MessagePatterns.GET_USER_BY_ID)
  async getUserById(@Payload() data: any) {
    try {
      // Handle different payload formats
      const userId = data?.id || (typeof data === 'string' ? data : null);
      
      if (!userId) {
        console.error('[UsersKafkaController] Missing user ID in payload:', JSON.stringify(data));
        return null;
      }

      console.log(`[UsersKafkaController] Looking up user: ${userId}`);
      const user = await this.usersService.findOne(userId);
      
      console.log(`[UsersKafkaController] Found user: ${user.id} - ${user.name}`);
      
      // Return only necessary fields for inter-service communication
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
      };
    } catch (error: any) {
      // Log the error for debugging
      if (error?.status === 404 || error?.statusCode === 404 || error?.name === 'NotFoundException') {
        console.log(`[UsersKafkaController] User not found: ${data?.id || 'unknown'}`);
        return null;
      }
      
      // Log unexpected errors
      console.error('[UsersKafkaController] Error fetching user:', {
        message: error?.message,
        status: error?.status,
        payload: data,
      });
      return null;
    }
  }

  @MessagePattern(MessagePatterns.GET_USERS_BY_IDS)
  async getUsersByIds(@Payload() data: { ids: string[] }) {
    try {
      const users = await this.usersService.findByIds(data.ids || []);
      return users.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
      }));
    } catch (error) {
      return [];
    }
  }

  @MessagePattern(MessagePatterns.GET_ALL_USERS)
  async getAllUsers() {
    try {
      const users = await this.usersService.findAll();
      return users.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
      }));
    } catch (error) {
      return [];
    }
  }
}

