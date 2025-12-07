/**
 * RSA 密钥文件路径
 */
export enum RSA_SECRET_PATH {
  /** 客户端RSA公钥文件名称 */
  RSA_CLIENT_PUBLIC_KEY = "client-public-key.pem",
  /** 客户端RSA私钥文件名称 */
  RSA_CLIENT_PRIVATE_KEY = "client-private-key.pem",
  /** 客户端RSA公钥文件路径 */
  RSA_CLIENT_PUBLIC_KEY_PATH = "/src/assets/privacy/client-public-key.pem",
  /** 客户端RSA私钥文件路径 */
  RSA_CLIENT_PRIVATE_KEY_PATH = "/src/assets/privacy/client-private-key.pem",

  /** 服务器RSA公钥文件名称 */
  RSA_SERVER_PUBLIC_KEY = "server-public-key.pem",
  /** 服务器RSA私钥文件名称 */
  RSA_SERVER_PRIVATE_KEY = "server-private-key.pem",
  /** 服务器RSA公钥文件路径 */
  RSA_SERVER_PUBLIC_KEY_PATH = "/src/assets/privacy/server-public-key.pem",
  /** 服务器RSA私钥文件路径 */
  RSA_SERVER_PRIVATE_KEY_PATH = "/src/assets/privacy/server-private-key.pem",
}

export enum CONFIG_PATH {}
