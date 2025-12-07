import { NestJsCommonTools, NestJsSwaggerTools } from "@/utils";

const { Controller, Get } = NestJsCommonTools;
const { ApiTags } = NestJsSwaggerTools;

@ApiTags("用户认证管理")
@Controller("user-auth")
export default class UserAuthController {
  @Get()
  async getHello(): Promise<string> {
    return await Promise.resolve("欢迎使用user用户认证模块功能，祝您使用愉快");
  }
}
