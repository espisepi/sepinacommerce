import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class StoresService {
    constructor(private readonly prisma: PrismaService) { }

    async create(createStoreDto: any, ownerId: string) {
        // TODO: Implement store creation logic
        return { message: 'Store creation not implemented yet' };
    }

    async findAll(page = 1, limit = 10) {
        const skip = (page - 1) * limit;

        const [stores, total] = await Promise.all([
            this.prisma.store.findMany({
                where: { isActive: true },
                include: {
                    owner: true,
                    _count: {
                        select: {
                            products: true,
                            orders: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.store.count({
                where: { isActive: true },
            }),
        ]);

        return {
            stores,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const store = await this.prisma.store.findUnique({
            where: { id },
            include: {
                owner: true,
                products: {
                    where: { isActive: true },
                    take: 10,
                },
                categories: {
                    where: { isActive: true },
                },
                _count: {
                    select: {
                        products: true,
                        orders: true,
                    },
                },
            },
        });

        if (!store) {
            throw new NotFoundException('Store not found');
        }

        return store;
    }

    async findBySlug(slug: string) {
        const store = await this.prisma.store.findUnique({
            where: { slug },
            include: {
                owner: true,
                products: {
                    where: { isActive: true },
                    include: {
                        prices: true,
                        images: true,
                    },
                },
                categories: {
                    where: { isActive: true },
                },
            },
        });

        if (!store) {
            throw new NotFoundException('Store not found');
        }

        return store;
    }

    async update(id: string, updateStoreDto: any, userId: string) {
        // TODO: Check if user has permission to update this store
        const store = await this.prisma.store.findUnique({
            where: { id },
        });

        if (!store) {
            throw new NotFoundException('Store not found');
        }

        if (store.ownerId !== userId) {
            throw new ForbiddenException('You can only update your own stores');
        }

        const updatedStore = await this.prisma.store.update({
            where: { id },
            data: updateStoreDto,
        });

        return updatedStore;
    }

    async remove(id: string, userId: string) {
        const store = await this.prisma.store.findUnique({
            where: { id },
        });

        if (!store) {
            throw new NotFoundException('Store not found');
        }

        if (store.ownerId !== userId) {
            throw new ForbiddenException('You can only delete your own stores');
        }

        // Soft delete by setting isActive to false
        await this.prisma.store.update({
            where: { id },
            data: { isActive: false },
        });

        return { message: 'Store deleted successfully' };
    }
}
