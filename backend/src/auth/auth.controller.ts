import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('gitea')
  @UseGuards(AuthGuard('gitea'))
  async giteaLogin() {
    // Initiates the Gitea OAuth2 login flow
  }

  @Get('gitea/callback')
  @UseGuards(AuthGuard('gitea'))
  async giteaLoginCallback(@Req() req, @Res() res: Response) {
    // req.user logic is handled by the strategy
    const { accessToken, refreshToken } = await this.authService.generateTokens(req.user);

    // Set refresh token in HttpOnly cookie
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // In a real frontend scenario, redirect back to frontend with the access token
    // or send JSON if it's an API route from the SPA.
    return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3001'}/login/callback?token=${accessToken}`);
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  getProfile(@Req() req) {
    return req.user;
  }
}
