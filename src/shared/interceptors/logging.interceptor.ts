/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-console */
import type { RxjsTypes } from "@/types";
import { RxjsTools } from "@/utils";
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";

const { tap } = RxjsTools;

export interface Response<T> {
  code: number;
  data: T;
  message: string;
}

@Injectable()
export default class LoggingInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): RxjsTypes.Observable<Response<T>> {
    console.info("请求日志记录器");

    return next.handle().pipe(
      tap({
        next: () => {
          const response = context.switchToHttp().getResponse();
        },
        error: error => {
          console.error("错误日志记录器", error);
        },
      }),
    );
  }
}
