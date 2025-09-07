import {
    Controller,
    Post,
    Body,
    UseGuards,
    Req,
    Res,
    Get,
    Query,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Register a new user' })
    @ApiResponse({ status: 201, description: 'User registered successfully' })
    @ApiResponse({ status: 409, description: 'User already exists' })
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Login user' })
    @ApiResponse({ status: 200, description: 'Login successful' })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    async login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }

    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Refresh access token' })
    @ApiResponse({ status: 200, description: 'Token refreshed successfully' })
    @ApiResponse({ status: 401, description: 'Invalid refresh token' })
    async refreshToken(@Body('refreshToken') refreshToken: string) {
        return this.authService.refreshToken(refreshToken);
    }

    @Post('forgot-password')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Request password reset' })
    @ApiResponse({ status: 200, description: 'Reset email sent if user exists' })
    async forgotPassword(@Body('email') email: string) {
        return this.authService.forgotPassword(email);
    }

    @Post('reset-password')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Reset password with token' })
    @ApiResponse({ status: 200, description: 'Password reset successfully' })
    @ApiResponse({ status: 400, description: 'Invalid or expired token' })
    async resetPassword(
        @Body('token') token: string,
        @Body('password') password: string,
    ) {
        return this.authService.resetPassword(token, password);
    }

    @Get('google')
    @UseGuards(AuthGuard('google'))
    @ApiOperation({ summary: 'Google OAuth login' })
    async googleAuth(@Req() req: Request) {
        // This will redirect to Google
    }

    @Get('google/callback')
    @UseGuards(AuthGuard('google'))
    @ApiOperation({ summary: 'Google OAuth callback' })
    async googleAuthRedirect(@Req() req: Request, @Res() res: Response) {
        // Handle Google OAuth callback
        const user = req.user as any;
        // TODO: Create or update user with Google data
        res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=...`);
    }

    @Get('facebook')
    @UseGuards(AuthGuard('facebook'))
    @ApiOperation({ summary: 'Facebook OAuth login' })
    async facebookAuth(@Req() req: Request) {
        // This will redirect to Facebook
    }

    @Get('facebook/callback')
    @UseGuards(AuthGuard('facebook'))
    @ApiOperation({ summary: 'Facebook OAuth callback' })
    async facebookAuthRedirect(@Req() req: Request, @Res() res: Response) {
        // Handle Facebook OAuth callback
        const user = req.user as any;
        // TODO: Create or update user with Facebook data
        res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=...`);
    }

    @Get('apple')
    @UseGuards(AuthGuard('apple'))
    @ApiOperation({ summary: 'Apple OAuth login' })
    async appleAuth(@Req() req: Request) {
        // This will redirect to Apple
    }

    @Get('apple/callback')
    @UseGuards(AuthGuard('apple'))
    @ApiOperation({ summary: 'Apple OAuth callback' })
    async appleAuthRedirect(@Req() req: Request, @Res() res: Response) {
        // Handle Apple OAuth callback
        const user = req.user as any;
        // TODO: Create or update user with Apple data
        res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=...`);
    }

    @Post('logout')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Logout user' })
    @ApiResponse({ status: 200, description: 'Logout successful' })
    async logout(@Req() req: Request) {
        // TODO: Implement token blacklisting if needed
        return { message: 'Logout successful' };
    }

    @Post('enable-2fa')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Enable two-factor authentication' })
    @ApiResponse({ status: 200, description: '2FA enabled successfully' })
    async enableTwoFactor(@Req() req: Request) {
        const userId = (req.user as any).id;
        return this.authService.enableTwoFactor(userId);
    }

    @Post('verify-2fa')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Verify two-factor authentication' })
    @ApiResponse({ status: 200, description: '2FA verified successfully' })
    async verifyTwoFactor(
        @Req() req: Request,
        @Body('token') token: string,
    ) {
        const userId = (req.user as any).id;
        return this.authService.verifyTwoFactor(userId, token);
    }
}
