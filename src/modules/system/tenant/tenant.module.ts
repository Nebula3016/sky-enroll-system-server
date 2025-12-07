import { NestJsCommonTools } from "@/utils/index";
import { TenantController } from "./controller/tenant.controller";
import TenantService from "./service/tenant.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [TenantController],
  providers: [TenantService],
  exports: [TenantService],
})
export default class TenantModule {}
