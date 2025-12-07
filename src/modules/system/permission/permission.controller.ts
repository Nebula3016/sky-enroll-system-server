import { NestJsCommonTools } from "@/utils";
import PermissionService from "./permission.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("permissions")
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Get()
  async getHelloPermission(): Promise<string> {
    return await Promise.resolve("欢迎使用permission权限模块功能，祝您使用愉快");
  }
}
