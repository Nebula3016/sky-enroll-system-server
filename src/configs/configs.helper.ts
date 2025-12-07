import { JsYamlTools, NodePathTools } from "@/utils";

const { join } = NodePathTools;
const { JsYamlUtils } = JsYamlTools;

export const CONFIG_TYPES: Record<string, IConfigsTypes.ConfigType> = {
  APPLICATION: "application",
  PLATFORM: "platform",
  SYSTEM: "system",
};

export const CONFIG_YAML_FILE: string = "../assets/ymls";

export const CONFIG_YAML_EXT: string = ".yml";

export default class ConfigsHelper {
  constructor() {}

  /**
   * @description 获取系统配置yml文件（同步）
   * @param {string} env 环境标识，可选，默认为当前环境
   * @returns {SystemConfigInterface} 系统配置对象
   */
  public getSystemYmlConfig(): IConfigsTypes.SystemConfigInterface {
    try {
      const filePath = this.getYmlFilePath(CONFIG_TYPES.SYSTEM);

      const config = JsYamlUtils.readYamlFileSync<{ systemConfig: IConfigsTypes.SystemConfigInterface }>(filePath);

      if (!config.systemConfig) {
        throw new Error(`系统配置结构错误: 缺少 systemConfig 字段`);
      }

      config.systemConfig.nodeEnvConfig = process.env as IConfigsTypes.ConfigEnvInterface;

      return config.systemConfig;
    } catch (error: any) {
      throw new Error(`获取系统配置失败: ${error.message}`);
    }
  }

  /**
   * @description 获取应用配置yml文件（同步）
   * @param {string} env 环境标识，可选，默认为当前环境
   * @returns {ApplicationConfigInterface} 应用配置对象
   */
  public getApplicationYmlConfig(): IConfigsTypes.ApplicationConfigInterface {
    try {
      const filePath = this.getYmlFilePath(CONFIG_TYPES.APPLICATION);

      const config = JsYamlUtils.readYamlFileSync<{ applicationConfig: IConfigsTypes.ApplicationConfigInterface }>(
        filePath,
      );

      if (!config.applicationConfig) {
        throw new Error(`应用配置结构错误: 缺少 applicationConfig 字段`);
      }

      return config.applicationConfig;
    } catch (error: any) {
      throw new Error(`获取应用配置失败: ${error.message}`);
    }
  }

  /**
   * @description 获取平台配置yml文件（同步）
   * @param {string} env 环境标识，可选，默认为当前环境
   * @returns {PlatformConfigInterface} 平台配置对象
   */
  public getPlatformYmlConfig(): IConfigsTypes.PlatformConfigInterface {
    try {
      const filePath = this.getYmlFilePath(CONFIG_TYPES.PLATFORM);

      const config = JsYamlUtils.readYamlFileSync<{ platformConfig: IConfigsTypes.PlatformConfigInterface }>(filePath);

      if (!config.platformConfig) {
        throw new Error(`平台配置结构错误: 缺少 platformConfig 字段`);
      }

      return config.platformConfig;
    } catch (error: any) {
      throw new Error(`获取平台配置失败: ${error.message}`);
    }
  }

  /**
   * @description 根据配置类型和环境获取yml配置文件路径
   * @param {string} configType 配置类型 (application | platform | system)
   * @param {string} env 环境标识（支持全写和缩写）
   * @returns {string} yml文件路径
   */
  public getYmlFilePath(configType: IConfigsTypes.ConfigType): string {
    // 处理编译后的路径问题：如果在dist目录中，则指向src目录的配置文件
    const isCompiledCode = __dirname.includes("dist");
    const configDir = isCompiledCode ? join(__dirname, CONFIG_YAML_FILE) : join(__dirname, "ymls");
    return join(configDir, `${configType}${CONFIG_YAML_EXT}`);
  }
}
