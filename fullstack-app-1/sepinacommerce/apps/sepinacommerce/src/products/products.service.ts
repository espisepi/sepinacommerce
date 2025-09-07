import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class ProductsService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll(storeId?: string, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const where = storeId ? { storeId, isActive: true } : { isActive: true };

        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                include: {
                    store: true,
                    category: true,
                    prices: true,
                    variants: true,
                    _count: {
                        select: {
                            reviews: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.product.count({ where }),
        ]);

        return {
            products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: {
                store: true,
                category: true,
                prices: true,
                variants: {
                    include: {
                        prices: true,
                        inventory: true,
                    },
                },
                reviews: {
                    where: { isPublished: true },
                    include: {
                        customer: true,
                    },
                },
            },
        });

        if (!product) {
            throw new Error('Product not found');
        }

        return product;
    }
}
