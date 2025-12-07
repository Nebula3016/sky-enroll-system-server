import { NestJsCommonTools } from "@/utils";
import RoleService from "./role.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("roles")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Get()
  async getHelloRole(): Promise<string> {
    return await Promise.resolve("欢迎使用role角色模块功能，祝您使用愉快");
  }
}
