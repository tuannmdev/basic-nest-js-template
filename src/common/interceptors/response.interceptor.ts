import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { I18nService } from 'nestjs-i18n';
import { ApiResponse } from '../interfaces/api-response.interface';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  constructor(private readonly i18n: I18nService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    const request = context.switchToHttp().getRequest();
    const lang = request.headers['accept-language'] || request.query.lang || 'vi';

    return next.handle().pipe(
      map((data) => {
        // If data is already in the expected format, return as is
        if (data && typeof data === 'object' && 'success' in data) {
          return data;
        }

        // Transform data to standard format
        return {
          success: true,
          message: this.i18n.t('common.success', { lang }),
          data,
        };
      }),
      catchError((error) => {
        const errorResponse: ApiResponse<T> = {
          success: false,
          message: error.message || this.i18n.t('common.error', { lang }),
          error: {
            statusCode: error.status || 500,
            timestamp: new Date().toISOString(),
            path: request.url,
          },
        };

        throw errorResponse;
      }),
    );
  }
}
