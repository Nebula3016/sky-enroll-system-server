import { NestJsCommonTools } from "@/utils";
import LogService from "./log.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("logs")
export class LogController {
  constructor(private readonly logService: LogService) {}

  @Get()
  async getHelloLog(): Promise<string> {
    return await Promise.resolve("欢迎使用log日志模块功能，祝您使用愉快");
  }
}
