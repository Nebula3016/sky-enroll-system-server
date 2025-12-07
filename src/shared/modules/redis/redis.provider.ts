import { IoRedisTools } from "@/utils";
import type { NestJsCommonTypes, IoRedisTypes } from "@/types";
import { ConfigService } from "@nestjs/config";

const { Redis } = IoRedisTools;

// Redis实例标识符
export const DEFAULT_REDIS_CLIENT = Symbol("DEFAULT_REDIS_CLIENT");
export const REDIS_CLIENTS = Symbol("REDIS_CLIENTS");

// Redis配置接口
export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db: number;
  name: string; // Redis实例名称
}

// 创建Redis客户端实例
export function createRedisClient(config: RedisConfig): IoRedisTypes.Redis {
  return new Redis({
    host: config.host,
    port: config.port,
    password: config.password,
    db: config.db,
  });
}

// Redis提供者类
export class RedisProvider {
  // 获取默认Redis客户端提供者
  static getDefaultRedisClient(): NestJsCommonTypes.Provider {
    return {
      provide: DEFAULT_REDIS_CLIENT,
      useFactory: (configService: ConfigService) => {
        const defaultConfig: RedisConfig = {
          host: configService.get<string>("NODE_REDIS_HOST", "localhost"),
          port: configService.get<number>("NODE_REDIS_PORT", 6379),
          password: configService.get<string>("NODE_REDIS_PASSWORD"),
          db: configService.get<number>("NODE_REDIS_DB", 0),
          name: "default",
        };
        return createRedisClient(defaultConfig);
      },
      inject: [ConfigService],
    };
  }

  // 获取Redis客户端集合提供者
  static getRedisClients(): NestJsCommonTypes.Provider {
    return {
      provide: REDIS_CLIENTS,
      useFactory: (defaultClient: IoRedisTypes.Redis) => {
        return new Map([[DEFAULT_REDIS_CLIENT, defaultClient]]);
      },
      inject: [DEFAULT_REDIS_CLIENT],
    };
  }

  // 获取所有Redis提供者
  static getRedisProviders(): NestJsCommonTypes.Provider[] {
    return [RedisProvider.getDefaultRedisClient(), RedisProvider.getRedisClients()];
  }
}
