import { NestJsCommonTools, NestJsConfigTools } from "@/utils";
import ConfigsProvider from "./configs.provider";
import ConfigsService from "./config.service";

const { Module, Global } = NestJsCommonTools;
const { ConfigModule, ConfigService } = NestJsConfigTools;

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [
    ConfigService,
    ConfigsService,
    ConfigsProvider.getSystemConfigProvider(),
    ConfigsProvider.getApplicationConfigProvider(),
    ConfigsProvider.getPlatformConfigProvider(),
  ],
  exports: [
    ConfigService,
    ConfigsService,
    ConfigsProvider.getSystemConfigProvider(),
    ConfigsProvider.getApplicationConfigProvider(),
    ConfigsProvider.getPlatformConfigProvider(),
  ],
})
export default class ConfigsModule {}
