import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { SwaggerInitializer } from './swagger';
import { Logger, ValidationPipe } from '@nestjs/common';
import { GlobalExceptionFilter, ResponseInterceptor } from './filters';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  app.enableCors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: '*',
  });

  app.useGlobalPipes(new ValidationPipe());

  app.setGlobalPrefix('api', { exclude: ['', '/healthcheck'] });

  app.useGlobalFilters(new GlobalExceptionFilter(configService));

  app.useGlobalInterceptors(new ResponseInterceptor(configService));

  const port: number = Number(configService.get('app.port')) || 3000;

  const Swagger = new SwaggerInitializer({
    version: configService.get('app.apiVersion'),
    title: configService.get('app.name'),
    servers: [
      {
        url: `http://localhost:${port}/api/`,
        name: 'Local Server',
      },
    ],
    description: '',
  });
  Swagger.setup(app);

  await app.listen(port);

  Logger.log(`🚀 Application is running on: http://localhost:${port}/api`);
  Logger.log(`🚀 Swagger on: http://localhost:${port}/swagger`);
}

bootstrap();
