import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-oauth2';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';

@Injectable()
export class GiteaStrategy extends PassportStrategy(Strategy, 'gitea') {
  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {
    super({
      authorizationURL: `${configService.get<string>('GITEA_URL', 'http://localhost:3000')}/login/oauth/authorize`,
      tokenURL: `${configService.get<string>('GITEA_URL', 'http://localhost:3000')}/login/oauth/access_token`,
      clientID: configService.get<string>('GITEA_CLIENT_ID', ''),
      clientSecret: configService.get<string>('GITEA_CLIENT_SECRET', ''),
      callbackURL: configService.get<string>('GITEA_CALLBACK_URL', 'http://localhost:3000/api/auth/gitea/callback'),
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, cb: any): Promise<any> {
    try {
      // In a real OAuth2 strategy (unlike passport-github which does it automatically),
      // we might need to fetch the user profile using the access token.
      const response = await fetch(`${this.configService.get<string>('GITEA_URL', 'http://localhost:3000')}/api/v1/user`, {
        headers: {
          Authorization: `token ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new UnauthorizedException('Failed to fetch user profile from Gitea');
      }

      const userProfile = await response.json();
      const user = await this.authService.validateOAuthLogin(userProfile);
      return cb(null, user);
    } catch (error) {
      return cb(error, false);
    }
  }
}
