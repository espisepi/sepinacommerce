import { IsString, IsOptional, IsBoolean, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum AddressType {
    SHIPPING = 'SHIPPING',
    BILLING = 'BILLING',
}

export class CreateAddressDto {
    @ApiProperty({ enum: AddressType, example: AddressType.SHIPPING })
    @IsEnum(AddressType)
    type: AddressType;

    @ApiProperty({ example: 'John' })
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'Doe' })
    @IsString()
    lastName: string;

    @ApiProperty({ example: 'ACME Corp', required: false })
    @IsOptional()
    @IsString()
    company?: string;

    @ApiProperty({ example: 'Calle Mayor 123' })
    @IsString()
    address1: string;

    @ApiProperty({ example: 'Piso 2, Puerta A', required: false })
    @IsOptional()
    @IsString()
    address2?: string;

    @ApiProperty({ example: 'Madrid' })
    @IsString()
    city: string;

    @ApiProperty({ example: 'Madrid', required: false })
    @IsOptional()
    @IsString()
    state?: string;

    @ApiProperty({ example: '28001' })
    @IsString()
    postalCode: string;

    @ApiProperty({ example: 'Spain' })
    @IsString()
    country: string;

    @ApiProperty({ example: '+34612345678', required: false })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiProperty({ example: false, required: false })
    @IsOptional()
    @IsBoolean()
    isDefault?: boolean;
}
