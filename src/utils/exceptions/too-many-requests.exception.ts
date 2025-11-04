import { HttpException, HttpStatus } from '@nestjs/common';

export class TooManyRequestsException extends HttpException {
  constructor(message?: string | object) {
    // HttpStatus.TOO_MANY_REQUESTS === 429
    super(message ?? 'Too Many Requests', HttpStatus.TOO_MANY_REQUESTS);
  }
}
