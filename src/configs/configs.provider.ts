import ConfigsService from "./config.service";

/** 系统配置提供者 */
export const SYSTEM_CONFIG_TOKEN = "SYSTEM_CONFIG";

/** 应用配置提供者 */
export const APPLICATION_CONFIG_TOKEN = "APPLICATION_CONFIG";

/** 平台配置提供者 */
export const PLATFORM_CONFIG_TOKEN = "PLATFORM_CONFIG";

export default class ConfigsProvider {
  constructor() {}

  // 系统配置提供者
  static getSystemConfigProvider() {
    return {
      provide: SYSTEM_CONFIG_TOKEN,
      useFactory: (configsService: ConfigsService): any => {
        return configsService.getSystemConfig;
      },
      inject: [ConfigsService],
    };
  }

  // 应用配置提供者

  static getApplicationConfigProvider() {
    return {
      provide: APPLICATION_CONFIG_TOKEN,
      useFactory: (configsService: ConfigsService): any => {
        return configsService.getApplicationConfig;
      },
      inject: [ConfigsService],
    };
  }

  // 平台配置提供者
  static getPlatformConfigProvider() {
    return {
      provide: PLATFORM_CONFIG_TOKEN,
      useFactory: (configsService: ConfigsService): any => {
        return configsService.getPlatformConfig;
      },
      inject: [ConfigsService],
    };
  }
}
