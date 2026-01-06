import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { ProductsResponseDto, ProductResponseDto } from './dto/product.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new product' })
  @ApiBody({ type: CreateProductDto })
  @ApiResponse({ status: 201, description: 'Product created successfully', type: ProductResponseDto })
  async create(@Body() createProductDto: CreateProductDto) {
    return {
      data: await this.productsService.create(createProductDto),
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiQuery({ name: 'category', required: false, type: String, description: 'Filter by category' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Search products by name, description, or category' })
  @ApiResponse({ status: 200, description: 'List of products', type: ProductsResponseDto })
  async findAll(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    if (category) {
      const products = await this.productsService.findByCategory(category);
      return {
        data: products,
        count: products.length,
      };
    }
    if (search) {
      const products = await this.productsService.search(search);
      return {
        data: products,
        count: products.length,
      };
    }
    const products = await this.productsService.findAll();
    return {
      data: products,
      count: products.length,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ status: 200, description: 'Product details', type: ProductResponseDto })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async findOne(@Param('id') id: string) {
    return {
      data: await this.productsService.findOne(id),
    };
  }

  @Get('batch/ids')
  @ApiOperation({ summary: 'Get products by IDs (batch)' })
  @ApiQuery({ name: 'ids', description: 'Comma-separated product IDs', example: 'id1,id2,id3' })
  @ApiResponse({ status: 200, description: 'List of products', type: ProductsResponseDto })
  async findByIds(@Query('ids') ids: string) {
    const idArray = ids ? ids.split(',') : [];
    const products = await this.productsService.findByIds(idArray);
    return {
      data: products,
      count: products.length,
    };
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get products by category' })
  @ApiParam({ name: 'category', description: 'Product category' })
  @ApiResponse({ status: 200, description: 'List of products in category', type: ProductsResponseDto })
  async findByCategory(@Param('category') category: string) {
    const products = await this.productsService.findByCategory(category);
    return {
      data: products,
      count: products.length,
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update product (full update)' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({ status: 200, description: 'Product updated successfully', type: ProductResponseDto })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return {
      data: await this.productsService.update(id, updateProductDto),
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update product (partial update)' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({ status: 200, description: 'Product updated successfully', type: ProductResponseDto })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async patch(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return {
      data: await this.productsService.update(id, updateProductDto),
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete product' })
  @ApiParam({ name: 'id', description: 'Product ID' })
  @ApiResponse({ status: 200, description: 'Product deleted successfully', type: ProductResponseDto })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async remove(@Param('id') id: string) {
    return {
      data: await this.productsService.remove(id),
    };
  }
}

