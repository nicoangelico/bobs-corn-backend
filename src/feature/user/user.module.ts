import { Module } from '@nestjs/common';

import {
  LoginService,
  UserJwtService,
  UserRepository,
  UserSchema,
  GetUserService,
} from '.';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [MongooseModule.forFeature([UserSchema])],
  providers: [
    UserRepository,
    JwtService,
    LoginService,
    UserJwtService,
    GetUserService,
  ],
  exports: [LoginService, UserJwtService, GetUserService],
})
export class UserModule {}
