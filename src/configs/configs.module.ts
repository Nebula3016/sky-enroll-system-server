import { NestJsCommonTools } from "@/utils";
import ConfigsProvider from "./configs.provider";
import ConfigsService from "./config.service";

const { Module, Global } = NestJsCommonTools;

@Global()
@Module({
  controllers: [],
  providers: [
    ConfigsService,
    ConfigsProvider.getSystemConfigProvider(),
    ConfigsProvider.getApplicationConfigProvider(),
    ConfigsProvider.getPlatformConfigProvider(),
  ],
  exports: [
    ConfigsService,
    ConfigsProvider.getSystemConfigProvider(),
    ConfigsProvider.getApplicationConfigProvider(),
    ConfigsProvider.getPlatformConfigProvider(),
  ],
})
export default class ConfigsModule {}
