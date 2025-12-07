import typeormTools from "@/utils/nestjs-tools/typeorm.tools";
import { ITenantModel } from "../../types/tenant";

const { Entity, PrimaryGeneratedColumn, Column } = typeormTools;

@Entity("sys_tenant")
export default class TenantEntity implements ITenantModel {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: ITenantModel["id"];

  @Column({ type: "varchar", length: 32, unique: true, comment: "租户代码" })
  code: ITenantModel["code"];

  @Column({ type: "varchar", length: 50, nullable: true, comment: "租户名称" })
  name: ITenantModel["name"];

  @Column({ type: "varchar", length: 50, nullable: true, comment: "数据库模式" })
  dbSchema: ITenantModel["dbSchema"];

  @Column({ type: "varchar", length: 100, nullable: true, comment: "租户域名" })
  domain: ITenantModel["domain"];

  @Column({ type: "text", nullable: true, comment: "租户平台" })
  platformConfig: ITenantModel["platformConfig"];

  @Column({ type: "text", nullable: true, comment: "租户备注" })
  remark: ITenantModel["remark"];

  @Column({ type: "int", default: 1, comment: "租户状态" })
  status: ITenantModel["status"];

  @Column({ type: "datetime", nullable: true, comment: "创建时间" })
  createTime: ITenantModel["createTime"];

  @Column({ type: "datetime", nullable: false, comment: "更新时间" })
  updateTime: ITenantModel["updateTime"];

  @Column({ type: "varchar", length: 32, nullable: true, comment: "创建人" })
  createBy: ITenantModel["createBy"];

  @Column({ type: "varchar", length: 32, nullable: false, comment: "更新人" })
  updateBy: ITenantModel["updateBy"];
}
