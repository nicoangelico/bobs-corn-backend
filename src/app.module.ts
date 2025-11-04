import { Module } from '@nestjs/common';
import { config } from './config';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './feature/user/user.module';
import { StoreModule } from './feature/store/store.module';
import { BuyModule } from './feature/buy/buy.module';
import { UserController, StoreController, BuyController } from './controllers';
import { JwtStrategy } from './auth';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('auth.jwtSecret'),
        signOptions: {
          expiresIn: '24h',
        },
      }),
    }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('mongo.uri'),
        dbName: configService.get<string>('mongo.dbName'),
      }),
    }),

    UserModule,
    StoreModule,
    BuyModule,
  ],
  controllers: [UserController, StoreController, BuyController],
  providers: [JwtStrategy],
  exports: [JwtModule, PassportModule],
})
export class AppModule {}
