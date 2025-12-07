import { NestJsCommonTools } from "@/utils/index";
import { AuthController } from "./auth.controller";
import AuthService from "./auth.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export default class AuthModule {}
