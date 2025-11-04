import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor {
  private readonly apiVersion: string;

  constructor(private readonly configService: ConfigService) {
    this.apiVersion = this.configService.get<string>('app.apiVersion', '1.0');
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();

    if (request.url === '/healthcheck') {
      return next.handle();
    }

    return next.handle().pipe(
      map((data: T) => {
        return {
          success: true,
          status_code: HttpStatus.OK,
          data,
          meta: {
            api_version: this.apiVersion,
            timestamp: new Date().toISOString(),
          },
        };
      }),
      catchError((err) => {
        throw err;
      }),
    );
  }
}
