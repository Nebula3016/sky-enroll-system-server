import { NestJsCommonTools } from "@/utils/index";
import { TypeOrmModule } from "@nestjs/typeorm";
import UserAuthController from "./controller/user-auth.controller";
import UserRoleController from "./controller/user-role.controller";
import { UserController } from "./controller/user.controller";
import UserService from "./service/user.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [TypeOrmModule.forFeature([], "mysql-connect")],
  controllers: [UserController, UserAuthController, UserRoleController],
  providers: [UserService],
  exports: [UserService],
})
export default class UserModule {}
