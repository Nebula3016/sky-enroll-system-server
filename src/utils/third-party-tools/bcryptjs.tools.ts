import * as bcryptjs from "bcryptjs";

/**
 * 加密选项接口
 */
export interface EncryptOptions {
  rounds: number;
  minor?: "a" | "b";
}

/**
 * @class BcryptJsUtils
 * @description BcryptJs工具类，封装了常用的密码加密和比对方法
 */
export class BcryptJsUtils {
  /**
   * @function encrypt
   * @description 加密明文
   * @param plaintext 明文
   * @param options 加密选项
   * @returns Promise<string> 加密后的密文
   */
  public static async encrypt(plaintext: string, options: EncryptOptions): Promise<string> {
    try {
      const salt = await bcryptjs.genSalt(options.rounds);
      const hash = await bcryptjs.hash(plaintext, salt);
      return hash;
    } catch (error: any) {
      return Promise.reject(new Error(error.message || "Encryption failed"));
    }
  }

  /**
   * @function compare
   * @description 比对明文和加密后的密文
   * @param plaintext 明文
   * @param hash 加密后的密文
   * @returns Promise<boolean> 是否匹配
   */
  public static async compare(plaintext: string, hash: string): Promise<boolean> {
    try {
      const result = await bcryptjs.compare(plaintext, hash);
      return result;
    } catch (error: any) {
      return Promise.reject(new Error(error.message || "Comparison failed"));
    }
  }
}

// 默认导出
export default {
  bcryptjs,
  BcryptJsUtils,
};
