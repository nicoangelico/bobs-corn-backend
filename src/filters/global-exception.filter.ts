import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);
  private readonly apiVersion;

  constructor(private readonly configService: ConfigService) {
    this.apiVersion = this.configService.get<string>('app.apiVersion', '1.0');
  }

  async catch(exception: unknown, host: ArgumentsHost): Promise<void> {
    console.error(exception);
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const success = false;
    const timestamp = new Date().toISOString();
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    this.logger.error(`Unexpected error: ${JSON.stringify(exception)}`);

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null
      ) {
        message =
          (exceptionResponse as any).message ||
          JSON.stringify(exceptionResponse);
      }
    }

    if (
      !(exception instanceof HttpException) ||
      status === HttpStatus.INTERNAL_SERVER_ERROR
    ) {
      const context = ctx.getRequest().url;
      console.log('Unexpected error', context, exception);
    }

    if (status === HttpStatus.TOO_MANY_REQUESTS) {
      message = message || '🚫 Too many requests';
    }

    response.status(status).json({
      success,
      status_code: status,
      data: { message },
      meta: {
        api_version: this.apiVersion,
        timestamp,
      },
    });
  }
}
