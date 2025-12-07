import { IGeneralShareMethodInterface, IGlobalShareModel } from "@/types/shared-types/global-share";

/**
 * @interface IUserInfoJsonType
 * @description 用户信息数据信息对象类型，定义与数据表对应的基本字段结构和数据类型
 */
export type IUserInfoJsonType = IUserInfoJsonInterface & IUserExtendJsonInterface;

/**
 * @interface IUserInfoJsonPartialType
 * @description 用户信息数据信息对象可选类型，定义与数据表对应的基本字段结构和数据类型
 */
export type IUserInfoJsonPartialType = Partial<IUserInfoJsonInterface> & Partial<IUserExtendJsonInterface>;

/**
 * @interface IUserModel
 * @description 用户信息模型类型
 */
export interface IUserModel extends IGlobalShareModel {
  /**
   * @field id {BigInt | String}
   * @type {varchar(50)} 数据表类型
   * @description 用户唯一标识（主键），用于数据关联和查询
   */
  id: bigint | string;

  /**
   * @field avatar {String}
   * @type {text} 数据表类型
   * @description 用户头像URL地址，用于用户界面显示
   */
  avatar: string;

  /**
   * @field email {String}
   * @type {varchar(60)} 数据表类型
   * @description 用户电子邮箱地址，用于系统通知、消息推送和账号验证
   */
  email: string;

  /**
   * @field phone {String}
   * @type {varchar(20)} 数据表类型
   * @description 用户手机号码，用于紧急联系、短信通知和账号验证
   */
  phone: string;

  /**
   * @field username {String}
   * @type {varchar(30)} 数据表类型
   * @description 用户名，作为账号的别名，用于系统内部识别和显示
   */
  username: string;

  /**
   * @field password {String}
   * @type {text} 数据表类型
   * @description 用户密码，应当以加密形式存储，用于账号安全验证
   */
  password: string;

  /**
   * @field remark {String}
   * @type {text} 数据表类型
   * @description 用户相关备注信息，用于管理员记录用户特殊情况或需求
   */
  remark: string;

  /**
   * @field lastLogin
   * @type {datetime} 数据表类型
   * @description 用户最后一次登录系统的时间，用于活跃度分析和安全监控
   */
  lastLogin: Date;

  /**
   * @field status
   * @type {int} 数据表类型
   * @description 用户状态标识，用于控制用户账号的可用性和访问权限
   * -1：已删除（不可恢复），0：已冻结（临时禁用），1：正常启用，2：已锁定（需验证）
   */
  status: -1 | 0 | 1 | 2;
}

/**
 * @interface IUserInfoJsonInterface
 * @description 用户信息数据信息对象接口，定义与数据表对应的基本字段结构和数据类型
 */
export interface IUserInfoJsonInterface extends IUserModel {}

/**
 * @interface IUserExtendJsonInterface
 * @description 用户扩展数据接口，包含非数据表字段但在业务逻辑中需要的临时属性
 */
export interface IUserExtendJsonInterface {
  /**
   * @field confirmPassword
   * @type {string} 数据表类型
   * @description 确认密码，用于注册和修改密码时的二次验证，增强用户输入安全性
   */
  confirmPassword: string;

  /**
   * @field emailCode
   * @type {string} 数据表类型
   * @description 电子邮箱验证码，用于邮箱验证流程和敏感操作的安全校验
   */
  emailCode: string;

  /**
   * @field deleteType
   * @type {number} 数据表类型
   * @description 删除操作类型选择，用于控制数据删除的方式和可恢复性
   * 0：物理删除（直接从数据库移除，不可恢复），1：逻辑删除（标记为已删除状态，可恢复）
   */
  deleteType: 0 | 1;
}

/**
 * @interface IUserMethodInterface
 * @extends IGeneralObjectMethodType
 * @description 用户数据实体类方法接口，定义用户对象应实现的业务方法和数据处理功能
 */
export interface IUserMethodInterface extends IGeneralShareMethodInterface {}
