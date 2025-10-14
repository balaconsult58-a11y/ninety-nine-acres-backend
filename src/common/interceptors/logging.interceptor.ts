import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');
  intercept(ctx: ExecutionContext, next: CallHandler) {
    const req = ctx.switchToHttp().getRequest();
    const { method, originalUrl } = req;
    const now = Date.now();
    return next
      .handle()
      .pipe(tap(() => this.logger.log(`${method} ${originalUrl} ${Date.now() - now}ms`)));
  }
}
