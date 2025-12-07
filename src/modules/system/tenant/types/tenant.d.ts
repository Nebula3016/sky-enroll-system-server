/**
 * @interface ITenantInfoTypes
 * @description 租户信息类型，继承自租户信息接口、租户模型接口和用户扩展接口，用于获取租户的详细信息。
 */
export type ITenantInfoTypes = ITenantInfoInterface & ITenantExtendInterface;

export type ITenantInfoPartialTypes = Partial<ITenantInfoInterface & Partial<ITenantExtendInterface>>;

/**
 * @interface ITenantInfoInterface
 * @description 租户信息接口，继承自租户模型接口，用于获取租户的详细信息。
 */
export interface ITenantInfoInterface extends ITenantModel {}

/**
 * @interface ITenantExtendInterface
 * @description 用户扩展 JSON 接口，用于存储用户扩展信息。
 */
export interface ITenantExtendInterface {}

/**
 * @interface ITenantModel
 * @description 租户模型接口（数据表结构），定义了租户的基本信息和属性。
 */
export interface ITenantModel {
  /**
   * @field id {BigInt | String}
   * @type {varchar(50)}
   * @description 用户唯一标识（主键），用于数据关联和查询
   */
  id: bigint | string;

  /**
   * @field code {String}
   * @type {varchar(50)}
   * @description 租户代码，用于唯一标识租户
   */
  code: string;

  /**
   * @field name {String}
   * @type {varchar(50)}
   * @description 租户名称，用于标识租户
   */
  name: string;

  /**
   * @field dbSchema {String}
   * @type {varchar(50)}
   * @description 租户数据库模式，用于数据库隔离
   */
  dbSchema: string;

  /**
   * @field domain {String}
   * @type {varchar(100)}
   * @description 租户域名，用于标识租户域名
   */
  domain: string;

  /**
   * @field platformConfig {String | Record<string, any>}
   * @type {text}
   * @description 租户平台，用于标识租户平台
   */
  platformConfig: string | Record<string, any>;

  /**
   * @field remark {String}
   * @type {text}
   * @description 租户备注，用于存储租户备注信息
   */
  remark: string;

  /**
   * @field status
   * @type {int}
   * @description 状态标识，用于控制可用性和访问权限
   * -1：已删除（不可恢复），0：已冻结（临时禁用），1：正常启用，2：已锁定（需验证）
   */
  status: -1 | 0 | 1 | 2;

  /**
   * @field {String | Date} createTime
   * @type {String | Date}
   * @description 创建时间
   */
  createTime: string | Date;

  /**
   * @field {String | Date} updateTime
   * @type {String | Date}
   * @description 更新时间
   */
  updateTime: string | Date;

  /**
   * @field {String} createBy
   * @type {varchar(30)}
   * @description 创建人
   */
  createBy: string;

  /**
   * @field {String} updateBy
   * @type {varchar(30)}
   * @description 更新人
   */
  updateBy: string;
}
