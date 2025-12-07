// // tenant.middleware.ts
// @Injectable()
// export class TenantMiddleware implements NestMiddleware {
//   constructor(
//     private tenantMetadataService: TenantMetadataService,
//     private dataSourceManager: TenantDataSourceManager,
//     @Inject(REQUEST) private request: Request,
//   ) {}

//   async use(req: Request, res: Response, next: NextFunction) {
//     const tenantId = req.headers['sky-enroll-tenant-id'] as string;

//     if (!tenantId) {
//       throw new BadRequestException('缺少租户标识头 SKY-ENROLL-TENANT-ID');
//     }

//     // 1. 检查熔断状态
//     const isBlocked = await this.redis.get(`circuit:${tenantId}`);
//     if (isBlocked) throw new ServiceUnavailableException('租户服务暂时不可用');

//     // 2. 获取租户元数据
//     const tenant = await this.tenantMetadataService.getTenantByHeader(tenantId);

//     // 3. 获取租户数据源（可能创建新连接）
//     const dataSource = await this.dataSourceManager.getDataSource(
//       tenant.id,
//       tenant.database
//     );

//     // 4. 注入请求上下文（关键！）
//     req['tenantContext'] = {
//       id: tenant.id,
//       database: tenant.database,
//       dataSource, // 传递给后续service
//     };

//     next();
//   }
// }
