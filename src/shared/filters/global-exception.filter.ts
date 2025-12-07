/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-console */
import type { NestJsCommonTypes, ExpressTypes } from "@/types";
import { NestJsCommonTools } from "@/utils";

const { Catch } = NestJsCommonTools;

@Catch()
export default class GlobalExceptionFilter implements NestJsCommonTypes.ExceptionFilter {
  catch(exception: unknown, context: NestJsCommonTypes.ArgumentsHost) {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<ExpressTypes.Request>();
    const response = ctx.getResponse<ExpressTypes.Response>();

    console.log("异常日志记录器", exception);

    if ((exception as any).status === 429) {
      return response.status(429).json({ statusCode: 429, message: "频繁操作，请稍后再试" });
    }

    return response.status(500).json({ statusCode: 500, message: "内部服务器错误" });
  }
}
