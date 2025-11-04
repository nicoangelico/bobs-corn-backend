import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { ILogin } from '../interfaces';

export class LoginBodyDto implements ILogin {
  @ApiProperty({ example: 'nico@gmail.com', description: 'Email' })
  @IsString()
  email: string;

  @ApiProperty({ example: '12345678', description: 'Contraseña' })
  @IsString()
  password: string;
}