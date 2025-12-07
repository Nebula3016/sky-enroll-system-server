/* eslint-disable no-console */
import type { RxjsTypes } from "@/types";
import { RxjsTools } from "@/utils";
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";

const { map } = RxjsTools;

export interface Response<T> {
  code: number;
  data: T;
  message: string;
}

@Injectable()
export default class GlobalInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): RxjsTypes.Observable<Response<T>> {
    this.requestInterceptor();

    return next.handle().pipe(map((value: any, index: number): any => this.responseInterceptor(value, index)));
  }

  public requestInterceptor() {
    console.log("全局请求拦截器: Before...");
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public responseInterceptor(value: any, index: number) {
    console.log("全局响应拦截器: After...");
    return value;
  }
}
