import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  data: T;
  message?: string;
  total?: number;
  page?: number;
  limit?: number;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => {
        // Se já é uma resposta formatada, retorna como está
        if (data && typeof data === 'object' && 'data' in data) {
          return data;
        }

        // Caso contrário, formata a resposta
        return {
          data,
          message: 'Operação realizada com sucesso',
        };
      }),
    );
  }
}
