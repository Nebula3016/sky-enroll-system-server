/**
 * @typedef {ITenantAdminInfoInterface & ITenantAdminExtendInterface} ITenantAdminInfoTypes
 * @description 租户管理员完整信息类型
 * 组合了租户管理员基础信息和扩展信息，用于表示租户管理员的完整数据结构
 */
export type ITenantAdminInfoTypes = ITenantAdminInfoInterface & ITenantAdminExtendInterface;

/**
 * @typedef {Partial<ITenantAdminInfoInterface & Partial<ITenantAdminExtendInterface>>} ITenantAdminInfoPartialTypes
 * @description 租户管理员部分信息类型
 * 所有字段均为可选，用于更新操作或部分数据查询场景
 */
export type ITenantAdminInfoPartialTypes = Partial<ITenantAdminInfoInterface & Partial<ITenantAdminExtendInterface>>;

/**
 * @interface ITenantAdminInfoInterface
 * @extends {ITenantAdminModel}
 * @description 租户管理员基础信息接口
 * 继承自租户管理员模型接口，定义了租户管理员的核心数据结构
 */
export interface ITenantAdminInfoInterface extends ITenantAdminModel {}

/**
 * @interface ITenantAdminExtendInterface
 * @description 租户管理员扩展信息接口
 * 用于存储租户管理员的自定义扩展字段，支持业务层面的个性化需求
 */
export interface ITenantAdminExtendInterface {}

/**
 * @interface ITenantAdminModel
 * @description 租户管理员数据模型接口
 * 定义了租户管理员在数据库中的表结构，包含基本信息、状态管理和审计字段
 */
export interface ITenantAdminModel {
  /**
   * @property {bigint | string} id
   * @description 租户管理员唯一标识（主键）
   * 数据库类型：varchar(50)
   * 用于唯一标识租户管理员记录，支持数据关联和索引查询
   */
  id: bigint | string;

  /**
   * @property {bigint | string} user_id
   * @description 关联用户ID（外键）
   * 数据库类型：varchar(50)
   * 关联到用户表的主键，建立租户管理员与系统用户的映射关系
   */
  user_id: bigint | string;

  /**
   * @property {-1 | 0 | 1 | 2} status
   * @description 租户管理员状态标识
   * 数据库类型：int
   * 状态枚举值说明：
   * - -1：已删除（逻辑删除，不可恢复）
   * - 0：已冻结（临时禁用，可解冻）
   * - 1：正常启用（可正常使用）
   * - 2：已锁定（安全锁定，需要验证后解锁）
   */
  status: -1 | 0 | 1 | 2;

  /**
   * @property {string | Date} createTime
   * @description 记录创建时间
   * 数据库类型：datetime/timestamp
   * 记录租户管理员数据首次创建的时间戳，用于审计和数据追溯
   */
  createTime: string | Date;

  /**
   * @property {string | Date} updateTime
   * @description 记录最后更新时间
   * 数据库类型：datetime/timestamp
   * 记录租户管理员数据最近一次修改的时间戳，用于数据变更追踪
   */
  updateTime: string | Date;

  /**
   * @property {string} createBy
   * @description 创建人标识
   * 数据库类型：varchar(30)
   * 记录创建该租户管理员记录的操作人员标识（用户ID或用户名）
   */
  createBy: string;

  /**
   * @property {string} updateBy
   * @description 最后更新人标识
   * 数据库类型：varchar(30)
   * 记录最后一次修改该租户管理员记录的操作人员标识（用户ID或用户名）
   */
  updateBy: string;
}
