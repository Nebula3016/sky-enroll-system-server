// import type { TypeormTypes } from "@/types";
// import { NestJsCommonTools } from "@/utils";

// const { Injectable, Inject, NotFoundException, BadRequestException } = NestJsCommonTools;

// @Injectable()
// export class TenantMetadataService {
//   constructor(
//     @Inject("META_DATA_SOURCE")
//     private metaDataSource: TypeormTypes.DataSource,
//   ) {}

//   async getTenantByHeader(headerValue: string): Promise<{ id: string; database: string }> {
//     // 1. 严格校验租户ID格式 (防注入)
//     if (!/^[a-z0-9]{8}$/.test(headerValue)) {
//       throw new BadRequestException("无效的租户标识");
//     }

//     // 2. 从元数据库查询（缓存+DB二级查询）
//     const cacheKey = `tenant:${headerValue}`;
//     const cached = await this.redis.get(cacheKey);
//     if (cached) return JSON.parse(cached);

//     // 3. 通过参数化查询防止SQL注入
//     const tenant = await this.metaDataSource
//       .createQueryBuilder(Tenant, "t")
//       .where("t.id = :id AND t.status = :active", {
//         id: headerValue,
//         active: "ACTIVE",
//       })
//       .getOne();

//     if (!tenant) throw new NotFoundException("租户不存在");

//     // 4. 缓存结果（TTL 5分钟）
//     await this.redis.setex(cacheKey, 300, JSON.stringify(tenant));
//     return tenant;
//   }
// }
