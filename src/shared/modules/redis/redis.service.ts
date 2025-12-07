import { Inject, Injectable } from "@nestjs/common";
import Redis from "ioredis";
import { REDIS_CLIENTS } from "./redis.provider";

@Injectable()
export class RedisService {
  private currentClient: Redis;
  private clients: Map<symbol, Redis>;

  constructor(@Inject(REDIS_CLIENTS) private readonly clientsMap: Map<symbol, Redis>) {
    this.clients = clientsMap;
  }

  // 切换到指定的Redis实例
  switchToRedisClient(token: symbol): void {
    const client = this.clients.get(token);
    if (client) {
      this.currentClient = client;
    } else {
      throw new Error(`Redis client with token ${token.toString()} not found`);
    }
  }

  // 获取当前使用的Redis客户端
  getClient(): Redis {
    return this.currentClient;
  }

  // 获取指定token的Redis客户端
  getClientByToken(token: symbol): Redis | undefined {
    return this.clients.get(token);
  }

  // 添加新的Redis客户端
  addClient(token: symbol, client: Redis): void {
    this.clients.set(token, client);
  }

  // 移除Redis客户端
  removeClient(token: symbol): boolean {
    return this.clients.delete(token);
  }

  async set(key: string, value: string, expire?: number): Promise<string | null> {
    if (expire) {
      return await this.currentClient.set(key, value, "EX", expire);
    }
    return await this.currentClient.set(key, value);
  }

  async get(key: string): Promise<string | null> {
    return await this.currentClient.get(key);
  }

  async del(key: string): Promise<number> {
    return await this.currentClient.del(key);
  }

  async exists(key: string): Promise<number> {
    return await this.currentClient.exists(key);
  }

  async expire(key: string, seconds: number): Promise<number> {
    return await this.currentClient.expire(key, seconds);
  }

  async ttl(key: string): Promise<number> {
    return await this.currentClient.ttl(key);
  }

  async keys(pattern: string): Promise<string[]> {
    return await this.currentClient.keys(pattern);
  }

  async flushdb(): Promise<string> {
    return await this.currentClient.flushdb();
  }

  onModuleDestroy() {
    // 关闭所有Redis连接
    for (const client of this.clients.values()) {
      client.quit();
    }
  }
}
