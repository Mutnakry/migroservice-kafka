import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';
import axios from 'axios';

@ApiTags('health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Get service information' })
  @ApiResponse({ status: 200, description: 'Returns service greeting' })
  getHello(): string {
    return this.appService.getHello();
  }

  
  @Get('check-ip')
  async checkIP() {
    try {
      const response = await axios.get('https://api.ipify.org?format=json');
      return {
        outgoingIP: response.data.ip,
        message: 'Add this IP to provider whitelist'
      };
    } catch (error) {
      return { error: error.message };
    }
  }

  @Get('health')
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Service health status',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ok' },
        service: { type: 'string', example: 'User Service (Service-B)' },
        timestamp: { type: 'string', example: '2024-01-20T10:00:00.000Z' },
      },
    },
  })
  getHealth() {
    return {
      status: 'ok',
      service: 'User Service (Service-B)',
      timestamp: new Date().toISOString(),
    };
  }
}

