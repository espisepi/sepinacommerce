import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post('create-intent')
    @ApiOperation({ summary: 'Create payment intent' })
    @ApiResponse({ status: 201, description: 'Payment intent created successfully' })
    async createPaymentIntent(@Body() body: any) {
        return this.paymentsService.createPaymentIntent(body.orderId, body.amount, body.currency);
    }

    @Post('webhook')
    @ApiOperation({ summary: 'Process payment webhook' })
    @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
    async processWebhook(@Body() payload: any) {
        return this.paymentsService.processWebhook(payload, '');
    }
}
