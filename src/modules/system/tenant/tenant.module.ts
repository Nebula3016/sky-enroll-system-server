import { SKY_ENROLL_SYSTEM_DATABASE } from "@/database/database.module";
import { NestJsCommonTools, NestJsTypeormTools } from "@/utils/index";
import { TenantController } from "./controller/tenant.controller";
import TenantEntity from "./models/entitys/tenant.entity";
import TenantRepository from "./repository/tenant.repository";
import TenantService from "./service/tenant.service";

const { Module } = NestJsCommonTools;
const { TypeOrmModule } = NestJsTypeormTools;

@Module({
  imports: [TypeOrmModule.forFeature([TenantEntity], SKY_ENROLL_SYSTEM_DATABASE)],
  controllers: [TenantController],
  providers: [TenantService, TenantRepository],
  exports: [TenantService],
})
export default class TenantModule {}
