import { Body, Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { LoginService } from 'src/feature/user';
import { LoginBodyDto } from 'src/public/dtos';

@ApiBearerAuth()
@ApiTags('Usuario')
@Controller('user')
export class UserController {
  constructor(private readonly loginService: LoginService) {}

  @Post('login')
  loginUser(@Body() body: LoginBodyDto) {
    return this.loginService.login(body);
  }
}
