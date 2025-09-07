import {
    Controller,
    Get,
    Put,
    Post,
    Delete,
    Body,
    Param,
    Query,
    UseGuards,
    Req,
} from '@nestjs/common';
import { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('me')
    @ApiOperation({ summary: 'Get current user profile' })
    @ApiResponse({ status: 200, description: 'User profile retrieved successfully' })
    async getProfile(@Req() req: Request) {
        const userId = (req.user as any).id;
        return this.usersService.findById(userId);
    }

    @Put('me')
    @ApiOperation({ summary: 'Update current user profile' })
    @ApiResponse({ status: 200, description: 'Profile updated successfully' })
    async updateProfile(
        @Req() req: Request,
        @Body() updateUserDto: UpdateUserDto,
    ) {
        const userId = (req.user as any).id;
        return this.usersService.update(userId, updateUserDto, userId);
    }

    @Get('me/addresses')
    @ApiOperation({ summary: 'Get user addresses' })
    @ApiResponse({ status: 200, description: 'Addresses retrieved successfully' })
    async getAddresses(@Req() req: Request) {
        const userId = (req.user as any).id;
        const user = await this.usersService.findById(userId);
        return user.addresses;
    }

    @Post('me/addresses')
    @ApiOperation({ summary: 'Create new address' })
    @ApiResponse({ status: 201, description: 'Address created successfully' })
    async createAddress(
        @Req() req: Request,
        @Body() createAddressDto: CreateAddressDto,
    ) {
        const userId = (req.user as any).id;
        return this.usersService.createAddress(userId, createAddressDto);
    }

    @Put('me/addresses/:id')
    @ApiOperation({ summary: 'Update address' })
    @ApiResponse({ status: 200, description: 'Address updated successfully' })
    async updateAddress(
        @Req() req: Request,
        @Param('id') addressId: string,
        @Body() updateAddressDto: UpdateAddressDto,
    ) {
        const userId = (req.user as any).id;
        return this.usersService.updateAddress(addressId, updateAddressDto, userId);
    }

    @Delete('me/addresses/:id')
    @ApiOperation({ summary: 'Delete address' })
    @ApiResponse({ status: 200, description: 'Address deleted successfully' })
    async deleteAddress(@Req() req: Request, @Param('id') addressId: string) {
        const userId = (req.user as any).id;
        return this.usersService.deleteAddress(addressId, userId);
    }

    @Get('me/orders')
    @ApiOperation({ summary: 'Get user orders' })
    @ApiResponse({ status: 200, description: 'Orders retrieved successfully' })
    async getOrders(
        @Req() req: Request,
        @Query('page') page?: string,
        @Query('limit') limit?: string,
    ) {
        const userId = (req.user as any).id;
        const pageNum = page ? parseInt(page, 10) : 1;
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.usersService.getUserOrders(userId, pageNum, limitNum);
    }

    @Get('me/reviews')
    @ApiOperation({ summary: 'Get user reviews' })
    @ApiResponse({ status: 200, description: 'Reviews retrieved successfully' })
    async getReviews(
        @Req() req: Request,
        @Query('page') page?: string,
        @Query('limit') limit?: string,
    ) {
        const userId = (req.user as any).id;
        const pageNum = page ? parseInt(page, 10) : 1;
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.usersService.getUserReviews(userId, pageNum, limitNum);
    }

    @Post('me/export-data')
    @ApiOperation({ summary: 'Request data export (GDPR)' })
    @ApiResponse({ status: 200, description: 'Data export request submitted' })
    async requestDataExport(@Req() req: Request) {
        const userId = (req.user as any).id;
        return this.usersService.requestDataExport(userId);
    }

    @Post('me/delete-data')
    @ApiOperation({ summary: 'Request data deletion (GDPR)' })
    @ApiResponse({ status: 200, description: 'Data deletion request submitted' })
    async requestDataDeletion(@Req() req: Request) {
        const userId = (req.user as any).id;
        return this.usersService.requestDataDeletion(userId);
    }
}
