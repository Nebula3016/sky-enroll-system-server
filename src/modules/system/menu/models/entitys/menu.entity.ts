import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("sys_menu")
export class MenuEntity {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: number;

  @Column("varchar", { name: "name", length: 50, comment: "菜单名称" })
  name: string;

  @Column("varchar", { name: "path", length: 255, comment: "路由地址" })
  path: string;

  @Column("varchar", { name: "component", length: 255, nullable: true, comment: "组件路径" })
  component: string | null;

  @Column("varchar", { name: "icon", length: 50, nullable: true, comment: "菜单图标" })
  icon: string | null;

  @Column("int", { name: "sort_order", default: () => "'0'", comment: "显示顺序" })
  sortOrder: number;

  @Column("bigint", { name: "parent_id", default: () => "'0'", comment: "父菜单ID" })
  parentId: number;

  @Column("tinyint", { name: "is_active", width: 1, default: () => "'1'", comment: "菜单状态（1正常 0停用）" })
  isActive: boolean;

  @Column("datetime", { name: "created_at", comment: "创建时间" })
  createdAt: Date;

  @Column("bigint", { name: "created_by", comment: "创建人" })
  createdBy: number;

  @Column("datetime", { name: "updated_at", nullable: true, comment: "更新时间" })
  updatedAt: Date | null;

  @Column("bigint", { name: "updated_by", nullable: true, comment: "更新人" })
  updatedBy: number | null;

  @Column("datetime", { name: "deleted_at", nullable: true, comment: "删除时间" })
  deletedAt: Date | null;

  @Column("bigint", { name: "deleted_by", nullable: true, comment: "删除人" })
  deletedBy: number | null;
}
