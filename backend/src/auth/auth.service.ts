import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  async validateOAuthLogin(profile: any): Promise<User> {
    const { id, username, email, avatar_url } = profile;
    let user = await this.userRepository.findOne({ where: { giteaUserId: id } });

    if (!user) {
      user = this.userRepository.create({
        username,
        email,
        giteaUserId: id,
        profileImg: avatar_url,
      });
      await this.userRepository.save(user);
    } else {
      user.username = username;
      user.profileImg = avatar_url;
      user.email = email;
      await this.userRepository.save(user);
    }
    return user;
  }

  async generateTokens(user: User) {
    const payload = { sub: user.id, username: user.username, role: user.role };
    const accessToken = this.jwtService.sign(payload);
    // Refresh token can be generated identically but with a longer expiration
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
    
    // Save the refresh token to DB (usually hashed)
    user.refreshToken = refreshToken;
    await this.userRepository.save(user);

    return { accessToken, refreshToken };
  }

  async validateUserById(userId: number): Promise<User | null> {
    return this.userRepository.findOne({ where: { id: userId } });
  }
}
