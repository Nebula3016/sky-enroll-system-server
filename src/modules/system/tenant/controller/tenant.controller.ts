import { NestJsCommonTools } from "@/utils";
import TenantService from "../service/tenant.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("tenants")
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Get()
  async getHelloTenant(): Promise<string> {
    return await Promise.resolve("欢迎使用tenant租户模块功能，祝您使用愉快");
  }
}
