declare global {
  namespace IConfigsTypes {
    export type ConfigType = "application" | "platform" | "system";

    /**
     * @interface SystemConfigInterface
     * @description 系统配置信息接口
     */
    export interface SystemConfigInterface {
      nodeEnvConfig: ConfigEnvInterface;

      /**
       * @field jwtAuthConfig {Object} 字段
       * @description 身份认证相关配置
       */
      jwtAuthConfig: {
        /**
         * @field jwtAuthConf {Boolean} 字段
         * @description JWT身份鉴权开关（true：开启；false：关闭）
         */
        jwtAuthConf: boolean;

        /**
         * @field jwtSecretKey {String} 字段
         * @description JWT加密密钥
         */
        jwtSecretKey: string;

        /**
         * @field jwtExpireTime {Number} 字段
         * @description JWT过期时间（单位：秒）
         */
        jwtExpireTime: number;
      };

      /**
       * @field userInfoConf {Object} 字段
       * @description 用户信息加密相关配置
       */
      userInfoConf: {
        /**
         * @field enable {Boolean} 字段
         * @description 用户信息加密/解密开关（true：开启；false：关闭）
         */
        enable: boolean;

        /**
         * @field secretKey {String} 字段
         * @description 用户信息加密密钥
         */
        secretKey: string;

        /**
         * @field salt {Number} 字段
         * @description 用户信息加密盐值
         */
        salt: number;

        /**
         * @field passwordEncrypt {Boolean} 字段
         * @description 用户密码加密开关（true：开启；false：关闭）
         */
        passwordEncrypt: boolean;
      };

      /**
       * @field staticConfig {Object} 字段
       * @description 静态资源相关配置
       */
      staticConfig: {
        /**
         * @field directory {String} 字段
         * @description 静态资源文件目录
         */
        directory: string;

        /**
         * @field prefix {String} 字段
         * @description 静态资源访问前缀
         */
        prefix: string;
      };

      /**
       * @field loggerConfig {Object} 字段
       * @description 日志相关配置
       */
      loggerConfig: {
        /**
         * @field enable {Boolean} 字段
         * @description 关闭日志（true：开启；false：关闭）
         */
        enable: boolean;

        /**
         * @field directory {String} 字段
         * @description 日志文件目录
         */
        directory: string;

        /**
         * @field level {String} 字段
         * @description 日志级别
         */
        level: string;

        /**
         * @field compress {Boolean} 字段
         * @description 压缩日志（true：开启；false：关闭）
         */
        compress: boolean;

        /**
         * @field separator {String} 字段
         * @description 日志分隔符
         */
        separator: string;

        /**
         * @field maxSize {Number} 字段
         * @description 最大日志文件大小
         */
        maxSize: number;

        /**
         * @field maxFiles {Number} 字段
         * @description 最大日志文件数量
         */
        maxFiles: number;

        /**
         * @field dateFormat {String} 字段
         * @description 日志日期格式
         */
        dateFormat: string;

        /**
         * @field LogClassification {Object} 字段
         * @description 日志文件分类标识
         */
        LogClassification: {
          /**
           * @field info {String} 字段
           * @description 信息日志
           */
          info: string;

          /**
           * @field error {String} 字段
           * @description 错误日志
           */
          error: string;

          /**
           * @field warn {String} 字段
           * @description 警告日志
           */
          warn: string;

          /**
           * @field debug {String} 字段
           * @description 调试日志
           */
          debug: string;

          /**
           * @field silly {String} 字段
           * @description 追踪程序执行路径
           */
          silly: string;

          /**
           * @field verbose {String} 字段
           * @description 详细日志
           */
          verbose: string;
        };
      };

      /**
       * @field swaggerConfig {Object} 字段
       * @description Swagger配置
       */
      swaggerConfig: {
        /**
         * @field enable {Boolean} 字段
         * @description 是否启用Swagger
         */
        enable: boolean;
      };
    }

    /**
     * @interface ApplicationConfigInterface
     * @description 应用配置信息接口
     */
    export interface ApplicationConfigInterface {
      /**
       * @field prefix {String} 字段
       * @description 应用访问前缀
       */
      prefix: string;

      /**
       * @field version {String} 字段
       * @description 应用版本
       */
      version: string;

      /**
       * @field appAuthConf {Object} 字段
       * @description 应用认证相关配置
       */
      appAuthConf: {
        /**
         * @field enable {Boolean} 字段
         * @description 认证开关（true：开启认证；false：关闭认证）
         */
        enable: boolean;

        /**
         * @field encrypt {Boolean} 字段
         * @description 认证加密/解密开关（true：开启；false：关闭）
         */
        encrypt: boolean;

        /**
         * @field headers {Object} 字段
         * @description 认证标头以及标头信息
         */
        headers: {
          /**
           * @field Nebula-Authorization-Code {String} 字段
           * @description 授权码认证标头信息
           */
          "Nebula-Authorization-Code": string;
        };
      };
    }

    /**
     * @interface PlatformConfigInterface
     * @description 平台配置信息接口
     */
    export interface PlatformConfigInterface {
      /**
       * @field name {String} 字段
       * @description 平台名称
       */
      name: string;

      /**
       * @field version {String} 字段
       * @description 平台版本
       */
      version: string;

      /**
       * @field author {String} 字段
       * @description 平台作者
       */
      author: string;

      /**
       * @field website {String} 字段
       * @description 平台官网
       */
      website: string;

      /**
       * @field license {String} 字段
       * @description 平台授权协议
       */
      license: string;

      /**
       * @field copyright {String} 字段
       * @description 平台版权
       */
      copyright: string;

      /**
       * @field description {String} 字段
       * @description 平台描述
       */
      description: string;

      /**
       * @field email {String} 字段
       * @description 平台联系邮箱
       */
      email?: string;

      /**
       * @field techStack {String} 字段
       * @description 平台技术栈
       */
      techStack?: string;

      /**
       * @field environment {String} 字段
       * @description 平台环境
       */
      environment?: string;

      /**
       * @field apiVersion {String} 字段
       * @description 平台API版本
       */
      apiVersion?: string;

      /**
       * @field startTime {String} 字段
       * @description 平台启动时间
       */
      startTime?: string;

      /**
       * @field maintenance {Boolean} 字段
       * @description 平台维护状态（true: 维护中, false: 正常运行）
       */
      maintenance?: boolean;
    }

    export interface ConfigEnvInterface {
      /**
       * @field NODE_ENV {SystemEnvEnum} 字段
       * @description 环境变量
       */
      NODE_ENV: SystemEnvEnum;

      /**
       * @field NODE_APP_BASE_URL {String} 字段
       * @description 应用基础URL
       */
      NODE_APP_BASE_URL: string;

      /**
       * @field NODE_DB_MYSQL_TYPE {"mysql" | "mariadb"} 字段
       * @description MySQL数据库类型
       */
      NODE_DB_MYSQL_TYPE: "mysql" | "mariadb";

      /**
       * @field NODE_DB_MYSQL_HOST {String} 字段
       * @description MySQL数据库主机地址
       */
      NODE_DB_MYSQL_HOST: string;

      /**
       * @field NODE_DB_MYSQL_PORT {Number} 字段
       * @description MySQL数据库端口
       */
      NODE_DB_MYSQL_PORT: number;

      /**
       * @field NODE_APP_PREFIX {String} 字段
       * @description 应用访问前缀
       */
      NODE_APP_PREFIX: string;

      /**
       * @field NODE_DB_MYSQL_USERNAME {String} 字段
       * @description MySQL数据库用户名
       */
      NODE_DB_MYSQL_USERNAME: string;

      /**
       * @field NODE_DB_MYSQL_PASSWORD {String} 字段
       * @description MySQL数据库密码
       */
      NODE_DB_MYSQL_PASSWORD: string;

      /**
       * @field NODE_DB_MYSQL_DATABASE {String} 字段
       * @description MySQL数据库名称
       */
      NODE_DB_MYSQL_DATABASE: string;

      /**
       * @field NODE_DB_MYSQL_LOGGING {Boolean} 字段
       * @description MySQL数据库日志记录开关
       */
      NODE_DB_MYSQL_LOGGING: boolean;

      /**
       * @field NODE_DB_MYSQL_CHARSET {String} 字段
       * @description MySQL数据库字符集
       */
      NODE_DB_MYSQL_CHARSET: string;

      /**
       * @field NODE_DB_MYSQL_TIMEZONE {String} 字段
       * @description MySQL数据库时区设置
       */
      NODE_DB_MYSQL_TIMEZONE: string;

      /**
       * @field NODE_DB_MONGODB_URI {String} 字段
       * @description MongoDB数据库连接地址
       */
      NODE_DB_MONGODB_URI: string;

      /**
       * @field NODE_REDIS_HOST {String} 字段
       * @description Redis服务器主机地址
       */
      NODE_REDIS_HOST: string;

      /**
       * @field NODE_REDIS_PORT {Number} 字段
       * @description Redis服务器端口
       */
      NODE_REDIS_PORT: number;

      /**
       * @field NODE_REDIS_PASSWORD {String} 字段
       * @description Redis服务器密码
       */
      NODE_REDIS_PASSWORD: string;

      /**
       * @field NODE_REDIS_DB {Number} 字段
       * @description Redis数据库索引
       */
      NODE_REDIS_DB: number;

      /**
       * @field [key: string] {any} 字段
       * @description 其他环境变量
       */
      [key: string]: any;
    }
  }
}

export {};
