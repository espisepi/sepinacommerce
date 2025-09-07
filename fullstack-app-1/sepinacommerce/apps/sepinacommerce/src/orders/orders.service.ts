import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class OrdersService {
    constructor(private readonly prisma: PrismaService) { }

    async create(createOrderDto: any, userId: string) {
        // TODO: Implement order creation logic
        return { message: 'Order creation not implemented yet' };
    }

    async findAll(userId?: string, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const where = userId ? { customerId: userId } : {};

        const [orders, total] = await Promise.all([
            this.prisma.order.findMany({
                where,
                include: {
                    customer: true,
                    store: true,
                    items: {
                        include: {
                            product: true,
                            variant: true,
                        },
                    },
                    payments: true,
                    shipments: true,
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            this.prisma.order.count({ where }),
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

    async findOne(id: string) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: {
                customer: true,
                store: true,
                items: {
                    include: {
                        product: true,
                        variant: true,
                    },
                },
                payments: true,
                shipments: true,
            },
        });

        if (!order) {
            throw new Error('Order not found');
        }

        return order;
    }
}
