import { SystemEnvEnum } from "@/common/enums/system-env.enum";
import { SYSTEM_CONFIG_TOKEN } from "@/configs/configs.provider";
import { SKY_ENROLL_SYSTEM_DATABASE } from "@/database/database.module";
import MysqlDatabaseRepository from "@/database/repository/mysql-database.repository";
import type { TypeormTypes } from "@/types";
import { NestJsCommonTools, NestJsTypeormTools, NodePathTools, TypeormTools } from "@/utils";
import TenantEntity from "../models/entitys/tenant.entity";

const { Injectable, Inject } = NestJsCommonTools;
const { InjectRepository } = NestJsTypeormTools;
const { DataSource } = TypeormTools;
const { join, resolve } = NodePathTools;

@Injectable()
export default class TenantRepository extends MysqlDatabaseRepository<TenantEntity> {
  constructor(
    @Inject(SYSTEM_CONFIG_TOKEN) protected readonly systemConfig: IConfigsTypes.SystemConfigInterface,
    @InjectRepository(TenantEntity, SKY_ENROLL_SYSTEM_DATABASE)
    protected readonly repository: TypeormTypes.Repository<TenantEntity>,
  ) {
    super(repository);
  }

  /**
   * 初始化租户数据源
   * @param dbName
   */
  public async initTenantDataSource(dbName: string): Promise<TypeormTypes.DataSource> {
    const { nodeEnvConfig } = this.systemConfig;

    const config = {
      type: nodeEnvConfig.NODE_DB_MYSQL_TYPE,
      host: nodeEnvConfig.NODE_DB_MYSQL_HOST,
      port: nodeEnvConfig.NODE_DB_MYSQL_PORT,
      username: nodeEnvConfig.NODE_DB_MYSQL_USERNAME,
      password: nodeEnvConfig.NODE_DB_MYSQL_PASSWORD,
      database: dbName,
      entities: [resolve(__dirname, "/src/modules/**/*.entity{.ts,.js}")],
      migrations: [join(__dirname, "migrations/*{.ts,.js}")],
      synchronize: nodeEnvConfig.NODE_ENV === SystemEnvEnum.DEVELOPMENT,
      logging: false,
      charset: nodeEnvConfig.NODE_DB_MYSQL_CHARSET,
      timezone: nodeEnvConfig.NODE_DB_MYSQL_TIMEZONE,
    } as TypeormTypes.DataSourceOptions;

    const ds = new DataSource(config);
    await ds.initialize();
    return ds;
  }
}
