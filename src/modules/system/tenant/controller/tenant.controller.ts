import { NestJsCommonTools, NestJsSwaggerTools } from "@/utils";
import TenantService from "../service/tenant.service";

const { Controller, Get, Post, Put, Patch, Delete } = NestJsCommonTools;
const { ApiTags, ApiOperation } = NestJsSwaggerTools;

@ApiTags("租户管理")
@Controller("tenants")
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @ApiOperation({ summary: "欢迎使用tenant租户模块功能" })
  @Get()
  async getHelloTenant(): Promise<string> {
    return await Promise.resolve("欢迎使用tenant租户模块功能，祝您使用愉快");
  }

  /** 获取租户列表 */
  @ApiOperation({ summary: "获取租户列表" })
  @Get("tenant-list")
  async getTenantList(): Promise<any> {
    return await this.tenantService.getTenantList();
  }

  /** 创建租户 */
  @ApiOperation({ summary: "创建租户" })
  @Post("tenant-create")
  async createTenant(): Promise<any> {
    return await this.tenantService.createTenant();
  }

  /** 批量创建租户 */
  @ApiOperation({ summary: "批量创建租户" })
  @Post("tenant-batch-create")
  async createBatchTenant(): Promise<any> {
    return Promise.resolve("批量创建租户成功");
  }

  /** 更新租户（全量式） */
  @ApiOperation({ summary: "更新租户（全量式）" })
  @Put("tenant-update-full")
  async updateTenantFull(): Promise<any> {
    return await Promise.resolve("更新租户（全量式）成功");
  }

  /** 更新租户（增量式） */
  @ApiOperation({ summary: "更新租户（增量式）" })
  @Put("tenant-update-increment")
  async updateTenantIncrement(): Promise<any> {
    return await Promise.resolve("更新租户（增量式）成功");
  }

  /** 批量更新用户（全量式） */
  @ApiOperation({ summary: "批量更新租户（全量式）" })
  @Patch("tenant-update-full-batch")
  async updateTenantFullBatch(): Promise<any> {
    return await Promise.resolve("批量更新租户（全量式）成功");
  }

  /** 批量更新用户（增量式） */
  @ApiOperation({ summary: "批量更新租户（增量式）" })
  @Patch("tenant-update-increment-batch")
  async updateTenantIncrementBatch(): Promise<any> {
    return await Promise.resolve("批量更新租户（增量式）成功");
  }

  /** 删除租户 */
  @ApiOperation({ summary: "删除租户" })
  @Delete("tenant-delete")
  async deleteTenant(): Promise<any> {
    return await Promise.resolve("删除租户成功");
  }

  /** 批量删除租户 */
  @ApiOperation({ summary: "批量删除租户" })
  @Delete("tenant-delete-batch")
  async deleteTenantBatch(): Promise<any> {
    return await Promise.resolve("批量删除租户成功");
  }
}
