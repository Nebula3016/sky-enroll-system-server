import { SystemEnvEnum } from "@/common/enums/system-env.enum";
import ConfigsService from "@/configs/config.service";
import { NestJsCommonTools, NestJsMongooseTools, NestJsTypeormTools, NodePathTools } from "@/utils";
import DatabaseRepository from "./database.repository";
import DatabaseService from "./database.service";

const { TypeOrmModule } = NestJsTypeormTools;
const { MongooseModule } = NestJsMongooseTools;
const { Module, Global } = NestJsCommonTools;
const { resolve } = NodePathTools;

export const SKY_ENROLL_SYSTEM_DATABASE = "mysql-connect";
export const SKY_ENROLL_SYSTEM_MONGODB = "mongodb-connect";

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      name: SKY_ENROLL_SYSTEM_DATABASE,
      imports: [],
      inject: [ConfigsService],
      useFactory: (configService: ConfigsService) => {
        const { nodeEnvConfig } = configService.getSystemConfig;
        return {
          type: nodeEnvConfig.NODE_DB_MYSQL_TYPE,
          host: nodeEnvConfig.NODE_DB_MYSQL_HOST,
          port: nodeEnvConfig.NODE_DB_MYSQL_PORT,
          username: nodeEnvConfig.NODE_DB_MYSQL_USERNAME,
          password: nodeEnvConfig.NODE_DB_MYSQL_PASSWORD,
          database: nodeEnvConfig.NODE_DB_MYSQL_DATABASE,
          entities: [resolve(__dirname, "../modules/**/*.entity{.ts,.js}")],
          synchronize: nodeEnvConfig.NODE_ENV === SystemEnvEnum.DEVELOPMENT,
          logging: false,
          charset: nodeEnvConfig.NODE_DB_MYSQL_CHARSET,
          timezone: nodeEnvConfig.NODE_DB_MYSQL_TIMEZONE,
        };
      },
    }),

    MongooseModule.forRootAsync({
      connectionName: SKY_ENROLL_SYSTEM_MONGODB,
      imports: [],
      inject: [ConfigsService],
      useFactory: (configService: ConfigsService) => {
        const { nodeEnvConfig } = configService.getSystemConfig;
        return {
          uri: nodeEnvConfig.NODE_DB_MONGODB_URI,
        };
      },
    }),
  ],
  controllers: [],
  providers: [DatabaseService, DatabaseRepository],
  exports: [DatabaseService, DatabaseRepository],
})
export default class DatabaseModule {
  constructor() {}

  async onModuleInit() {}
}
