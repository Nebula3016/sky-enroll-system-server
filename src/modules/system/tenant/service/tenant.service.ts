import { NestJsCommonTools, UuidTools } from "@/utils";
import TenantRepository from "../repository/tenant.repository";

const { Injectable } = NestJsCommonTools;
const { UuidUtils } = UuidTools;

@Injectable()
export default class TenantService {
  constructor(private readonly tenantRepository: TenantRepository) {}

  /** 获取租户列表 */
  async getTenantList(): Promise<any> {
    try {
      const result = await this.tenantRepository.findAll();
      return Promise.resolve({
        code: 200,
        data: result,
        message: "成功获取租户列表",
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  /** 创建租户 */
  async createTenant(): Promise<any> {
    try {
      // 1. 生成安全的数据库名
      const dbSchema: string = "tenant_test";

      // 2. 在元数据库记录租户
      const result = await this.tenantRepository.create({
        id: UuidUtils.generateRandomNumbersV1(17, { prefix: "18" }),
        code: "tenant_test",
        name: "测试租户",
        dbSchema: "tenant_test",
        domain: "tenant.test.com",
        remark: "测试租户的备注",
        platformConfig: JSON.stringify({
          test: "test",
        }),
        status: 1,
        createTime: new Date(),
        updateTime: new Date(),
        createBy: "system",
        updateBy: "system",
      });

      // 3. 创建租户专属数据库
      this.tenantRepository.query(`CREATE DATABASE \`${dbSchema}\``);

      // 4. 动态初始化租户数据源
      const tenantDataSource = await this.tenantRepository.initTenantDataSource(dbSchema);

      // 5. 执行迁移 (TypeORM 自动建表)
      tenantDataSource.runMigrations();

      return Promise.resolve({
        code: 200,
        data: result,
        message: "成功创建租户",
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
