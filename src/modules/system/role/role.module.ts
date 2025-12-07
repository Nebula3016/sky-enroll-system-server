import { NestJsCommonTools } from "@/utils/index";
import { RoleController } from "./role.controller";
import RoleService from "./role.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [RoleController],
  providers: [RoleService],
  exports: [RoleService],
})
export default class RoleModule {}
