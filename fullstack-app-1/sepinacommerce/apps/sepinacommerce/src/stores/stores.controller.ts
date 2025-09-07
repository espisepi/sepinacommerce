import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    UseGuards,
    Req,
} from '@nestjs/common';
import { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { StoresService } from './stores.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Stores')
@Controller('stores')
export class StoresController {
    constructor(private readonly storesService: StoresService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create a new store' })
    @ApiResponse({ status: 201, description: 'Store created successfully' })
    async create(@Body() createStoreDto: any, @Req() req: Request) {
        const userId = (req.user as any).id;
        return this.storesService.create(createStoreDto, userId);
    }

    @Get()
    @ApiOperation({ summary: 'Get all active stores' })
    @ApiResponse({ status: 200, description: 'Stores retrieved successfully' })
    async findAll(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
    ) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.storesService.findAll(pageNum, limitNum);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get store by ID' })
    @ApiResponse({ status: 200, description: 'Store retrieved successfully' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async findOne(@Param('id') id: string) {
        return this.storesService.findOne(id);
    }

    @Get('slug/:slug')
    @ApiOperation({ summary: 'Get store by slug' })
    @ApiResponse({ status: 200, description: 'Store retrieved successfully' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async findBySlug(@Param('slug') slug: string) {
        return this.storesService.findBySlug(slug);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Update store' })
    @ApiResponse({ status: 200, description: 'Store updated successfully' })
    @ApiResponse({ status: 403, description: 'Forbidden' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async update(
        @Param('id') id: string,
        @Body() updateStoreDto: any,
        @Req() req: Request,
    ) {
        const userId = (req.user as any).id;
        return this.storesService.update(id, updateStoreDto, userId);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Delete store' })
    @ApiResponse({ status: 200, description: 'Store deleted successfully' })
    @ApiResponse({ status: 403, description: 'Forbidden' })
    @ApiResponse({ status: 404, description: 'Store not found' })
    async remove(@Param('id') id: string, @Req() req: Request) {
        const userId = (req.user as any).id;
        return this.storesService.remove(id, userId);
    }
}
