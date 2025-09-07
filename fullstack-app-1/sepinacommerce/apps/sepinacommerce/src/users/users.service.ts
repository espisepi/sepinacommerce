import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) { }

    async findById(id: string) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            include: {
                addresses: true,
                socialAccounts: true,
            },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return this.sanitizeUser(user);
    }

    async findByEmail(email: string) {
        return this.prisma.user.findUnique({
            where: { email },
        });
    }

    async update(id: string, updateUserDto: UpdateUserDto, currentUserId: string) {
        // Check if user is updating their own profile or is admin
        if (id !== currentUserId) {
            // TODO: Check if current user is admin
            throw new ForbiddenException('You can only update your own profile');
        }

        const user = await this.prisma.user.update({
            where: { id },
            data: updateUserDto,
        });

        return this.sanitizeUser(user);
    }

    async createAddress(userId: string, createAddressDto: CreateAddressDto) {
        // If this is set as default, unset other defaults
        if (createAddressDto.isDefault) {
            await this.prisma.address.updateMany({
                where: { userId },
                data: { isDefault: false },
            });
        }

        const address = await this.prisma.address.create({
            data: {
                ...createAddressDto,
                userId,
            },
        });

        return address;
    }

    async updateAddress(
        addressId: string,
        updateAddressDto: UpdateAddressDto,
        userId: string,
    ) {
        const address = await this.prisma.address.findFirst({
            where: { id: addressId, userId },
        });

        if (!address) {
            throw new NotFoundException('Address not found');
        }

        // If this is set as default, unset other defaults
        if (updateAddressDto.isDefault) {
            await this.prisma.address.updateMany({
                where: { userId },
                data: { isDefault: false },
            });
        }

        const updatedAddress = await this.prisma.address.update({
            where: { id: addressId },
            data: updateAddressDto,
        });

        return updatedAddress;
    }

    async deleteAddress(addressId: string, userId: string) {
        const address = await this.prisma.address.findFirst({
            where: { id: addressId, userId },
        });

        if (!address) {
            throw new NotFoundException('Address not found');
        }

        await this.prisma.address.delete({
            where: { id: addressId },
        });

        return { message: 'Address deleted successfully' };
    }

    async getUserOrders(userId: string, page = 1, limit = 10) {
        const skip = (page - 1) * limit;

        const [orders, total] = await Promise.all([
            this.prisma.order.findMany({
                where: { customerId: userId },
                include: {
                    items: {
                        include: {
                            product: true,
                            variant: true,
                        },
                    },
                    store: true,
                    payments: true,
                    shipments: true,
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.order.count({
                where: { customerId: userId },
            }),
        ]);

        return {
            orders,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }

    async getUserReviews(userId: string, page = 1, limit = 10) {
        const skip = (page - 1) * limit;

        const [reviews, total] = await Promise.all([
            this.prisma.review.findMany({
                where: { customerId: userId },
                include: {
                    product: true,
                    store: true,
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.review.count({
                where: { customerId: userId },
            }),
        ]);

        return {
            reviews,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }

    async requestDataExport(userId: string) {
        // TODO: Implement GDPR data export
        // This should collect all user data and prepare it for download
        return { message: 'Data export request submitted' };
    }

    async requestDataDeletion(userId: string) {
        // TODO: Implement GDPR data deletion
        // This should anonymize or delete user data according to legal requirements
        return { message: 'Data deletion request submitted' };
    }

    sanitizeUser(user: any) {
        const { password, twoFactorSecret, ...sanitized } = user;
        return sanitized;
    }
}
