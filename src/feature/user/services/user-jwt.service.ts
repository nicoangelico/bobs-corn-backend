import { Injectable, NotFoundException } from '@nestjs/common';
import { JwtService as NestJwtSerevice } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { JwtPayload } from 'src/public/interfaces';

@Injectable()
export class UserJwtService {
  private jwtSecret: string;

  constructor(
    private readonly nestJwtService: NestJwtSerevice,
    private readonly configService: ConfigService,
  ) {
    const { jwtSecret } = this.configService.get('auth');
    this.jwtSecret = jwtSecret;
  }

  async validatePasswordUser(
    password: string,
    userPassword: string,
  ): Promise<void> {
    const isMatch = await bcrypt.compare(password, userPassword);

    if (!isMatch) {
      throw new NotFoundException('User not found or password is incorrect.');
    }
  }

  async login(payload: JwtPayload): Promise<string> {
    return await this.nestJwtService.signAsync(payload, {
      secret: this.jwtSecret,
    });
  }
}
