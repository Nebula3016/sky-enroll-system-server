import { NestJsCommonTools } from "@/utils";
import AuthService from "./auth.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  async getHelloAuth() {
    return await Promise.resolve("欢迎使用auth认证模块功能，祝您使用愉快");
  }
}
