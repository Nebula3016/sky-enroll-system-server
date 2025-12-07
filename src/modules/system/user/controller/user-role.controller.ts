import { NestJsCommonTools, NestJsSwaggerTools } from "@/utils";

const { Controller, Get } = NestJsCommonTools;
const { ApiTags } = NestJsSwaggerTools;

@ApiTags("用户角色管理")
@Controller("user-role")
export default class UserRoleController {
  @Get()
  async getHello(): Promise<string> {
    return await Promise.resolve("欢迎使用用户角色模块功能，祝您使用愉快");
  }
}
