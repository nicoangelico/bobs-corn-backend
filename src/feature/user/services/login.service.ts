import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from '../repositories';
import { UserJwtService } from './user-jwt.service';
import { ILogin, ILoginResponse, JwtPayload } from 'src/public/interfaces';

@Injectable()
export class LoginService {
  constructor(
    private readonly userJwtService: UserJwtService,
    private readonly userRepository: UserRepository,
  ) {}

  async login(body: ILogin): Promise<ILoginResponse> {
    const { email, password } = body;

    const user = await this.userRepository.getOne({
      email,
    });

    if (!user) {
      throw new NotFoundException('User not found or password is incorrect.');
    }

    await this.userJwtService.validatePasswordUser(password, user.password);

    const payload: JwtPayload = {
      _id: user._id,
      name: user.name,
      role: user.role,
      email: user.email,
    };

    const access_token = await this.userJwtService.login(payload);

    return {
      access_token,
      role: user.role,
      name: user.name,
    };
  }
}
