import { NestJsCommonTools } from "@/utils/index";
import { PermissionController } from "./permission.controller";
import PermissionService from "./permission.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [PermissionController],
  providers: [PermissionService],
  exports: [PermissionService],
})
export default class PermissionModule {}
