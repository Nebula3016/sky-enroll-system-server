import { DotenvTools } from "@/utils";
import ConfigsHelper from "./configs.helper";

const { config } = DotenvTools;

export default class ConfigsService {
  private systemConfig!: IConfigsTypes.SystemConfigInterface;
  private applicationConfig!: IConfigsTypes.ApplicationConfigInterface;
  private platformConfig!: IConfigsTypes.PlatformConfigInterface;

  private configsHelper: ConfigsHelper = new ConfigsHelper();

  constructor() {
    this.init();
  }

  public init() {
    this.loadEnvConfig();
    this.registerSystemConfig();
    this.registerApplicationConfig();
    this.registerPlatformConfig();
  }

  /**
   * @description 注册系统配置（同步）
   * @param {string} env 环境标识，可选，默认为当前环境
   * @returns {void} 无返回值
   */
  registerSystemConfig(): void {
    try {
      this.systemConfig = this.configsHelper.getSystemYmlConfig();
    } catch (error: any) {
      throw new Error(`注册系统配置失败: ${error.message}`);
    }
  }

  /**
   * @description 注册应用配置（同步）
   * @param {string} env 环境标识，可选，默认为当前环境
   * @returns {void} 无返回值
   */
  registerApplicationConfig(): void {
    try {
      this.applicationConfig = this.configsHelper.getApplicationYmlConfig();
    } catch (error: any) {
      throw new Error(`注册应用配置失败: ${error.message}`);
    }
  }

  /**
   * @description 注册平台配置（同步）
   * @param {string} env 环境标识，可选，默认为当前环境
   * @returns {void} 无返回值
   */
  registerPlatformConfig(): void {
    try {
      this.platformConfig = this.configsHelper.getPlatformYmlConfig();
    } catch (error: any) {
      throw new Error(`注册平台配置失败: ${error.message}`);
    }
  }

  /**
   * @description 加载环境变量配置
   */
  loadEnvConfig() {
    config();

    config({
      path: `.env.${process.env.NODE_ENV}`,
    });
  }

  /**
   * @description 获取应用配置
   * @returns {ApplicationConfigInterface} 应用配置对象
   */
  get getApplicationConfig(): IConfigsTypes.ApplicationConfigInterface {
    return this.applicationConfig;
  }

  /**
   * @description 获取平台配置
   * @returns {PlatformConfigInterface} 平台配置对象
   */
  get getPlatformConfig(): IConfigsTypes.PlatformConfigInterface {
    return this.platformConfig;
  }

  /**
   * @description 获取系统配置
   * @returns {SystemConfigInterface} 系统配置对象
   */
  get getSystemConfig(): IConfigsTypes.SystemConfigInterface {
    return this.systemConfig;
  }
}
