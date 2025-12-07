import * as jsYaml from "js-yaml";
import {
  Stats,
  access,
  constants,
  existsSync,
  mkdir,
  promises,
  readFile,
  readFileSync,
  rename,
  unlink,
  writeFile,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { promisify } from "node:util";

class JsYamlUtils {
  constructor() {}

  /**
   * 【应用层方法】智能写入或创建YAML文件
   * 根据文件是否存在自动选择创建或覆盖模式，提供灵活的文件写入策略
   *
   * @param {string} filePath - YAML文件的完整路径
   * @param {T} data - 要写入的数据，支持任意类型的对象
   * @param {object} [options] - 配置选项
   * @param {boolean} [options.overwrite=true] - 是否允许覆盖已存在的文件，默认为true
   * @param {yaml.DumpOptions} [options.yamlOptions] - YAML序列化选项
   * @returns {Promise<{created: boolean, overwritten: boolean, filePath: string}>} 返回Promise，包含操作结果信息
   * @throws {Error} 当参数无效、文件已存在且不允许覆盖、或写入失败时抛出错误
   * @example
   * ```typescript
   * // 创建新文件或覆盖现有文件
   * const result = await yamlUtil.writeOrCreateYamlFile('./config.yml', { port: 3000 });
   * console.log(result.created); // true if file was created, false if overwritten
   *
   * // 仅在文件不存在时创建
   * await yamlUtil.writeOrCreateYamlFile('./config.yml', { port: 3000 }, {
   *   overwrite: false
   * });
   * ```
   */
  static async writeOrCreateYamlFile<T = any>(
    filePath: string,
    data: T,
    options: {
      overwrite?: boolean;
      yamlOptions?: jsYaml.DumpOptions;
    } = {},
  ): Promise<{ created: boolean; overwritten: boolean; filePath: string }> {
    // 参数验证
    validateFilePath(filePath);
    if (data === null || data === undefined) {
      throw new Error("数据不能为空");
    }

    const { overwrite = true, yamlOptions } = options;

    try {
      const exists = await this.yamlFileExists(filePath);

      if (exists && !overwrite) {
        throw new Error(`文件已存在且不允许覆盖: ${filePath}`);
      }

      // 确保目录存在
      const dir = dirname(filePath);
      await ensureDirectoryExists(dir);

      // 写入文件
      await writeYamlFileInternal(filePath, data, yamlOptions);

      return {
        created: !exists,
        overwritten: exists,
        filePath: resolve(filePath),
      };
    } catch (error: any) {
      throw new Error(`智能写入YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】读取YAML文件数据（异步）
   * 从指定路径读取YAML文件并解析为JavaScript对象，支持泛型类型推断
   *
   * @param {string} filePath - YAML文件的完整路径
   * @returns {Promise<T>} 返回Promise，resolve为解析后的数据对象
   * @throws {Error} 当文件不存在、文件为空、解析失败或路径无效时抛出错误
   * @example
   * ```typescript
   * // 读取配置文件
   * interface Config {
   *   port: number;
   *   host: string;
   * }
   * const config = await yamlUtil.readYamlFile<Config>('./config.yml');
   * console.log(config.port); // 类型安全的访问
   * ```
   */
  static async readYamlFile<T = any>(filePath: string): Promise<T> {
    // 参数验证
    validateFilePath(filePath);

    try {
      // 检查文件是否存在
      const exists = await this.yamlFileExists(filePath);
      if (!exists) {
        throw new Error(`文件不存在: ${filePath}`);
      }

      const readFilePromise = promisify(readFile);
      const fileContent = await readFilePromise(filePath, "utf8");

      // 检查文件是否为空
      if (!fileContent.trim()) {
        throw new Error(`文件内容为空: ${filePath}`);
      }

      const data = jsYaml.load(fileContent) as T;

      // 检查解析结果
      if (data === null || data === undefined) {
        throw new Error(`YAML文件解析结果为空: ${filePath}`);
      }

      return data;
    } catch (error: any) {
      throw new Error(`读取YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】读取YAML文件数据（同步）
   * 从指定路径同步读取YAML文件并解析为JavaScript对象，支持泛型类型推断
   *
   * @param {string} filePath - YAML文件的完整路径
   * @returns {T} 解析后的数据对象
   * @throws {Error} 当文件不存在、文件为空、解析失败或路径无效时抛出错误
   * @example
   * ```typescript
   * // 同步读取配置文件
   * interface Config {
   *   port: number;
   *   host: string;
   * }
   * const config = yamlUtil.readYamlFileSync<Config>('./config.yml');
   * console.log(config.port); // 类型安全的访问
   * ```
   */
  static readYamlFileSync<T = any>(filePath: string): T {
    // 参数验证
    validateFilePath(filePath);

    try {
      // 检查文件是否存在
      if (!existsSync(filePath)) {
        throw new Error(`文件不存在: ${filePath}`);
      }

      const fileContent = readFileSync(filePath, "utf8");

      // 检查文件是否为空
      if (!fileContent.trim()) {
        throw new Error(`文件内容为空: ${filePath}`);
      }

      const data = jsYaml.load(fileContent) as T;

      // 检查解析结果
      if (data === null || data === undefined) {
        throw new Error(`YAML文件解析结果为空: ${filePath}`);
      }

      return data;
    } catch (error: any) {
      throw new Error(`读取YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】写入数据到YAML文件（覆盖模式）
   * 将JavaScript对象序列化为YAML格式并写入文件，如果文件已存在则直接覆盖
   *
   * @param {string} filePath - YAML文件的完整路径
   * @param {T} data - 要写入的数据，支持任意类型的对象
   * @param {yaml.DumpOptions} [options] - YAML序列化选项，用于控制输出格式
   * @returns {Promise<void>} 返回Promise，操作完成时resolve
   * @throws {Error} 当参数无效、目录创建失败或写入失败时抛出错误
   * @example
   * ```typescript
   * // 写入配置数据
   * const config = { port: 3000, host: 'localhost' };
   * await yamlUtil.writeYamlFile('./config.yml', config);
   *
   * // 使用自定义YAML选项
   * await yamlUtil.writeYamlFile('./config.yml', config, {
   *   indent: 4,
   *   lineWidth: 120
   * });
   * ```
   */
  static async writeYamlFile<T = any>(filePath: string, data: T, options?: jsYaml.DumpOptions): Promise<void> {
    // 参数验证
    validateFilePath(filePath);
    if (data === null || data === undefined) {
      throw new Error("数据不能为空");
    }

    try {
      // 确保目录存在
      const dir = dirname(filePath);
      await ensureDirectoryExists(dir);

      await writeYamlFileInternal(filePath, data, options);
    } catch (error: any) {
      throw new Error(`写入YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】删除YAML文件
   * 安全删除指定路径的YAML文件，包含存在性检查
   *
   * @param {string} filePath - 要删除的YAML文件的完整路径
   * @returns {Promise<void>} 返回Promise，删除完成时resolve
   * @throws {Error} 当文件路径无效、文件不存在或删除失败时抛出错误
   * @example
   * ```typescript
   * // 删除配置文件
   * await yamlUtil.deleteYamlFile('./config.yml');
   * console.log('文件已删除');
   * ```
   */
  static async deleteYamlFile(filePath: string): Promise<void> {
    // 参数验证
    validateFilePath(filePath);

    try {
      // 检查文件是否存在
      const exists = await this.yamlFileExists(filePath);
      if (!exists) {
        throw new Error(`文件不存在，无法删除: ${filePath}`);
      }

      const unlinkPromise = promisify(unlink);
      await unlinkPromise(filePath);
    } catch (error: any) {
      throw new Error(`删除YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】重命名YAML文件
   * 安全地将YAML文件从一个路径移动到另一个路径，包含完整的验证检查
   *
   * @param {string} oldPath - 原文件的完整路径
   * @param {string} newPath - 新文件的完整路径
   * @returns {Promise<void>} 返回Promise，重命名完成时resolve
   * @throws {Error} 当路径无效、原文件不存在、目标文件已存在或重命名失败时抛出错误
   * @example
   * ```typescript
   * // 重命名配置文件
   * await yamlUtil.renameYamlFile('./old-config.yml', './new-config.yml');
   *
   * // 移动到不同目录
   * await yamlUtil.renameYamlFile('./config.yml', './backup/config.yml');
   * ```
   */
  static async renameYamlFile(oldPath: string, newPath: string): Promise<void> {
    // 参数验证
    validateFilePath(oldPath);
    validateFilePath(newPath);

    if (oldPath === newPath) {
      throw new Error("原路径和新路径不能相同");
    }

    try {
      // 检查原文件是否存在
      const exists = await this.yamlFileExists(oldPath);
      if (!exists) {
        throw new Error(`原文件不存在: ${oldPath}`);
      }

      // 检查新文件是否已存在
      const newExists = await this.yamlFileExists(newPath);
      if (newExists) {
        throw new Error(`目标文件已存在: ${newPath}`);
      }

      // 确保新文件的目录存在
      const newDir = dirname(newPath);
      await ensureDirectoryExists(newDir);

      const renamePromise = promisify(rename);
      await renamePromise(oldPath, newPath);
    } catch (error: any) {
      throw new Error(`重命名YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】检查YAML文件是否存在
   * 用于在执行文件操作前验证文件的存在性
   *
   * @param {string} filePath - YAML文件的完整路径
   * @returns {Promise<boolean>} 返回Promise，resolve为true表示文件存在，false表示不存在
   * @throws {Error} 当文件路径参数无效时抛出错误
   * @example
   * ```typescript
   * const exists = await yamlUtil.yamlFileExists('./config.yml');
   * if (exists) {
   *   console.log('文件存在');
   * }
   * ```
   */
  static async yamlFileExists(filePath: string): Promise<boolean> {
    // 参数验证
    validateFilePath(filePath);

    try {
      const accessPromise = promisify(access);
      await accessPromise(filePath, constants.F_OK);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 【应用层方法】创建空的YAML文件
   * 创建一个新的YAML文件，可选择性地写入初始数据，如果文件已存在则抛出错误
   *
   * @param {string} filePath - 要创建的YAML文件的完整路径
   * @param {T} [initialData] - 可选的初始数据，如果未提供则创建空对象
   * @returns {Promise<void>} 返回Promise，创建完成时resolve
   * @throws {Error} 当文件已存在、路径无效或创建失败时抛出错误
   * @example
   * ```typescript
   * // 创建空的YAML文件
   * await yamlUtil.createYamlFile('./config.yml');
   *
   * // 创建带初始数据的YAML文件
   * await yamlUtil.createYamlFile('./config.yml', {
   *   port: 3000,
   *   host: 'localhost'
   * });
   * ```
   */
  static async createYamlFile<T = any>(filePath: string, initialData?: T): Promise<void> {
    try {
      // 检查文件是否已存在
      const exists = await this.yamlFileExists(filePath);
      if (exists) {
        throw new Error(`YAML文件已存在: ${filePath}`);
      }

      // 确保目录存在
      const dir = dirname(filePath);
      await ensureDirectoryExists(dir);

      // 创建文件
      const data = initialData || ({} as T);
      await this.writeYamlFile(filePath, data);
    } catch (error: any) {
      throw new Error(`创建YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】更新YAML文件中的特定字段
   * 读取现有YAML文件，与新数据合并后写回文件，支持浅合并和深度合并两种模式
   *
   * @param {string} filePath - YAML文件的完整路径
   * @param {Partial<T>} updateData - 要更新的数据，支持部分字段更新
   * @param {boolean} [mergeDeep=true] - 是否进行深度合并，默认为true
   * @returns {Promise<T>} 返回Promise，resolve为合并后的完整数据对象
   * @throws {Error} 当文件不存在、数据无效或更新失败时抛出错误
   * @example
   * ```typescript
   * // 深度合并更新（默认）
   * const result = await yamlUtil.updateYamlFile('./config.yml', {
   *   database: { port: 5432 } // 只更新database.port，保留其他database字段
   * });
   *
   * // 浅合并更新
   * const result = await yamlUtil.updateYamlFile('./config.yml', {
   *   database: { port: 5432 } // 替换整个database对象
   * }, false);
   * ```
   */
  static async updateYamlFile<T = any>(
    filePath: string,
    updateData: Partial<T>,
    mergeDeep: boolean = true,
  ): Promise<T> {
    // 参数验证
    validateFilePath(filePath);
    if (!updateData || typeof updateData !== "object") {
      throw new Error("更新数据不能为空且必须是对象");
    }

    try {
      const existingData = await this.readYamlFile<T>(filePath);

      let updatedData: T;
      if (mergeDeep) {
        updatedData = deepMerge(existingData, updateData);
      } else {
        updatedData = { ...existingData, ...updateData };
      }

      await writeYamlFileInternal(filePath, updatedData);
      return updatedData;
    } catch (error: any) {
      throw new Error(`更新YAML文件失败: ${error.message}`);
    }
  }

  /**
   * 【应用层方法】获取YAML文件的统计信息
   * 获取指定YAML文件的详细统计信息，包括大小、创建时间、修改时间等
   *
   * @param {string} filePath - YAML文件的完整路径
   * @returns {Promise<fs.Stats>} 返回Promise，resolve为文件统计信息对象
   * @throws {Error} 当文件不存在或获取统计信息失败时抛出错误
   * @example
   * ```typescript
   * // 获取文件统计信息
   * const stats = await yamlUtil.getYamlFileStats('./config.yml');
   * console.log(`文件大小: ${stats.size} 字节`);
   * console.log(`创建时间: ${stats.birthtime}`);
   * console.log(`修改时间: ${stats.mtime}`);
   * console.log(`是否为文件: ${stats.isFile()}`);
   * ```
   */
  static async getYamlFileStats(filePath: string): Promise<Stats> {
    try {
      return promises.stat(filePath);
    } catch (error: any) {
      throw new Error(`获取YAML文件统计信息失败: ${error.message}`);
    }
  }
}

export default {
  JsYamlUtils,
  jsYaml,
};

/**
 * 【工具方法】验证文件路径
 * @param filePath 文件路径
 */
function validateFilePath(filePath: string): void {
  if (!filePath || typeof filePath !== "string") {
    throw new Error("文件路径不能为空且必须是字符串");
  }
  if (filePath.trim().length === 0) {
    throw new Error("文件路径不能为空字符串");
  }
}

/**
 * 【工具方法】内部写入YAML文件
 * @param filePath YAML文件路径
 * @param data 要写入的数据
 * @param options YAML序列化选项
 */
async function writeYamlFileInternal<T = any>(filePath: string, data: T, options?: jsYaml.DumpOptions): Promise<void> {
  const yamlContent = jsYaml.dump(data, {
    indent: 2,
    lineWidth: -1,
    noRefs: true,
    ...options,
  });
  const writeFilePromise = promisify(writeFile);
  await writeFilePromise(filePath, yamlContent, "utf8");
}

/**
 * 【工具方法】确保目录存在，如果不存在则创建
 * @param dirPath 目录路径
 */
async function ensureDirectoryExists(dirPath: string): Promise<void> {
  if (!dirPath || typeof dirPath !== "string") {
    throw new Error("目录路径不能为空且必须是字符串");
  }

  const accessPromise = promisify(access);
  const mkdirPromise = promisify(mkdir);

  try {
    await accessPromise(dirPath, constants.F_OK);
  } catch {
    await mkdirPromise(dirPath, { recursive: true });
  }
}

/**
 * 【工具方法】深度合并对象
 * @param target 目标对象
 * @param source 源对象
 * @returns 合并后的对象
 */
function deepMerge<T = any>(target: T, source: Partial<T>): T {
  if (!target || !source) {
    return target;
  }

  const result: any = { ...target };

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceValue = source[key];
      const targetValue = result[key];

      if (
        sourceValue &&
        typeof sourceValue === "object" &&
        !Array.isArray(sourceValue) &&
        targetValue &&
        typeof targetValue === "object" &&
        !Array.isArray(targetValue)
      ) {
        result[key] = this.deepMerge(targetValue, sourceValue);
      } else {
        result[key] = sourceValue;
      }
    }
  }

  return result as T;
}
