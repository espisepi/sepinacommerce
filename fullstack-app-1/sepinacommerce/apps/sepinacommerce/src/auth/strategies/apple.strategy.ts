import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-apple';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppleStrategy extends PassportStrategy(Strategy, 'apple') {
    constructor(private readonly configService: ConfigService) {
        super({
            clientID: configService.get<string>('APPLE_CLIENT_ID'),
            teamID: configService.get<string>('APPLE_TEAM_ID'),
            keyID: configService.get<string>('APPLE_KEY_ID'),
            privateKey: configService.get<string>('APPLE_PRIVATE_KEY'),
            callbackURL: '/auth/apple/callback',
        });
    }

    async validate(profile: any): Promise<any> {
        return {
            providerId: profile.id,
            email: profile.email,
            firstName: profile.name?.firstName,
            lastName: profile.name?.lastName,
            provider: 'apple',
        };
    }
}
