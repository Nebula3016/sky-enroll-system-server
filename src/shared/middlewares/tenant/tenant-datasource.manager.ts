// // tenant-datasource.manager.ts
// @Injectable({ scope: Scope.DEFAULT })
// export class TenantDataSourceManager {
//   private cache = new LRU<string, DataSource>({
//     max: 100, // 最大缓存100个活跃租户
//     maxAge: 30 * 60 * 1000, // 30分钟无访问自动回收
//     dispose: (key, ds) => ds.destroy(), // 关键：自动释放连接
//   });

//   constructor(
//     private configService: ConfigService,
//     private logger: Logger,
//   ) {}

//   async getDataSource(tenantId: string, database: string): Promise<DataSource> {
//     const cacheKey = `ds:${tenantId}`;

//     // 1. 优先返回缓存连接
//     if (this.cache.has(cacheKey)) {
//       return this.cache.get(cacheKey)!;
//     }

//     // 2. 创建新连接（带熔断保护）
//     try {
//       const ds = await this.createDataSource(database);

//       // 3. 验证连接有效性
//       await ds.query('SELECT 1');

//       // 4. 缓存连接（LRU自动管理生命周期）
//       this.cache.set(cacheKey, ds);
//       this.logger.log(`New datasource created for tenant ${tenantId}`);
//       return ds;
//     } catch (error) {
//       // 5. 熔断降级：记录故障租户，10分钟内拒绝请求
//       this.redis.setex(`circuit:${tenantId}`, 600, 'blocked');
//       throw new ServiceUnavailableException(
//         `租户数据库暂时不可用，请10分钟后重试`
//       );
//     }
//   }

//   private async createDataSource(database: string): Promise<DataSource> {
//     const config = {
//       type: 'mysql',
//       host: this.configService.get('DB_HOST'),
//       port: this.configService.get('DB_PORT'),
//       // 关键：使用租户专用低权限账号
//       username: this.configService.get('TENANT_DB_USER'),
//       password: this.configService.get('TENANT_DB_PASSWORD'),
//       database,
//       entities: [/* 租户业务实体 */],
//       synchronize: false,
//       // 连接池硬限制（防止单租户耗尽资源）
//       extra: {
//         connectionLimit: 5, // 每个租户最大5连接
//         acquireTimeout: 2000, // 2秒超时
//         waitForConnections: true,
//       },
//       // 自动重连配置
//       maxQueryExecutionTime: 5000,
//       retryAttempts: 3,
//       retryDelay: 1000,
//     };

//     const ds = new DataSource(config);
//     await ds.initialize();
//     return ds;
//   }
// }
