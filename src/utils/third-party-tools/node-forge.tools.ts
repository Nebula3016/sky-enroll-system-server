import type { NodeForgeTypes } from "@/types";
import { md, pki, util } from "node-forge";

class INodeForgeUtils {
  /**
   * 生成密钥对
   * @param {forge.pki.rsa.GenerateKeyPairOptions} options - 密钥对生成选项
   * @returns Promise<KeyPairResult> - 密钥对结果
   */
  static async generateKeyPair(
    options: pki.rsa.GenerateKeyPairOptions = {
      bits: 2048,
      e: 0x10001,
      algorithm: "rsa",
      workers: 4,
    },
  ): Promise<NodeForgeTypes.IKeyPairResult> {
    return new Promise((resolve, reject) => {
      pki.rsa.generateKeyPair(options, (err, keypair) => {
        if (err) reject(err);
        const privateKey = pki.privateKeyToPem(keypair.privateKey);
        const publicKey = pki.publicKeyToPem(keypair.publicKey);
        resolve({
          keypair,
          privateKey,
          publicKey,
        });
      });
    });
  }

  /**
   * 私钥签名数据
   * @param data 要签名的数据字符串
   * @param privateKey 私钥
   * @returns 签名后的字符串
   */
  static signByPrivateKey(data: string, privateKey: string): string {
    try {
      const privateKeyObject = pki.privateKeyFromPem(privateKey);
      const md_sha256 = md.sha256.create();
      md_sha256.update(data, "utf8");
      const signature = privateKeyObject.sign(md_sha256);
      return util.encode64(signature);
    } catch (error: any) {
      throw new Error(`failed to sign the data: ${error.message}`);
    }
  }

  /**
   * 公钥验证签名
   * @param data 原始数据字符串
   * @param signature 签名
   * @param publicKey 公钥
   * @returns 验证结果
   */
  static verifyByPublicKey(data: string, signature: string, publicKey: string): boolean {
    try {
      const publicKeyObject = pki.publicKeyFromPem(publicKey);
      const signatureBytes = util.decode64(signature);
      const md_sha256 = md.sha256.create();
      md_sha256.update(data, "utf8");
      return publicKeyObject.verify(md_sha256.digest().bytes(), signatureBytes);
    } catch (error: any) {
      throw new Error(`failed to verify the data: ${error.message}`);
    }
  }

  /**
   * 私钥公钥对象转文本
   * @param key 私钥或公钥对象
   * @returns PEM格式的密钥字符串
   */
  static keyToPem(key: pki.PrivateKey | pki.PublicKey): string {
    try {
      // 检查是否为私钥对象
      if ("d" in key && "p" in key && "q" in key) {
        // 这是一个私钥
        return pki.privateKeyToPem(key as pki.PrivateKey);
      } else {
        // 这是一个公钥
        return pki.publicKeyToPem(key as pki.PublicKey);
      }
    } catch (error: any) {
      throw new Error(`failed to convert key to pem: ${error.message}`);
    }
  }

  /**
   * 私钥公钥文本转对象
   * @param pem PEM格式的密钥字符串
   * @returns 密钥对象
   */
  static pemToKey(pem: string): pki.PrivateKey | pki.PublicKey {
    try {
      if (pem.includes("PRIVATE KEY")) {
        // 这是一个私钥PEM
        return pki.privateKeyFromPem(pem);
      } else {
        // 这是一个公钥PEM
        return pki.publicKeyFromPem(pem);
      }
    } catch (error: any) {
      throw new Error(`failed to convert pem to key: ${error.message}`);
    }
  }

  /**
   * 公钥加密明文
   * @param plaintext 要加密的明文字符串
   * @param publicKey 公钥
   * @returns 加密后的Base64字符串
   */
  static encryptByPublicKey(plaintext: string, publicKey: string): string {
    try {
      const publicKeyObject = pki.publicKeyFromPem(publicKey);
      const ciphertext: string = publicKeyObject.encrypt(plaintext);
      const ciphertextBase64 = util.encode64(ciphertext);
      return ciphertextBase64;
    } catch (error: any) {
      throw new Error(`failed to encrypt the data: ${error.message}`);
    }
  }

  /**
   * 私钥解密密文
   * @param ciphertext 要解密的密文字符串
   * @param privateKey 私钥
   * @returns 解密后的明文
   */
  static decryptByPrivateKey(ciphertext: string, privateKey: string): string {
    try {
      const ciphertextBase64 = util.decode64(ciphertext);
      const privateKeyObject = pki.privateKeyFromPem(privateKey);
      const plaintext = privateKeyObject.decrypt(ciphertextBase64);
      return plaintext;
    } catch (error: any) {
      throw new Error(`failed to decrypt the data: ${error.message}`);
    }
  }
}

export default {
  INodeForgeUtils,
  pki,
  md,
  util,
};
