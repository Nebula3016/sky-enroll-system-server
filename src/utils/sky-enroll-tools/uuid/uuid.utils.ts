import { generateRandomNumbersV1 } from "./function/generate-random-numbers";
import { generateUUIDOptionsV1Interface } from "./types/generate-random-numbers";

/**
 * UuidUtils
 * @description uuid工具类库
 */
class UuidUtils {
  constructor() {}

  /**
   * generateRandomNumbersV1
   * @description 生成随机数
   * @param length 随机数长度
   * @param {generateUUIDOptionsV1Interface} options 随机数选项
   * @returns 随机数
   */
  static generateRandomNumbersV1(length: number, options: generateUUIDOptionsV1Interface) {
    return generateRandomNumbersV1(length, options);
  }
}

export default { UuidUtils, generateRandomNumbersV1 };
