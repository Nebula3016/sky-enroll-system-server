export type IGlobalShareType = IGlobalShareModel & GeneralShareMethodInterface;

export type IGlobalSharePartialType = Partial<IGlobalShareModel> & Partial<GeneralShareMethodInterface>;

/**
 * @namespace IGlobalTypes
 * @description 全局共用类型定义
 */
export interface IGlobalShareModel {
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

/**
 * @interface GeneralShareMethodInterface
 * @description 定义公共数据实体类的标准方法接口，用于统一类的方法定义。
 */
export interface GeneralShareMethodInterface {
  /**
   * @method fromJson
   * @description 根据传入的 JSON 对象初始化当前数据对象。
   * @param {any} json - 包含初始化数据的 JSON 对象。
   * @returns {void}
   */
  fromJson(json: any): void;

  /**
   * @method fromJsonFormatData
   * @description 根据传入的 JSON 对象初始化数据，并对数据进行格式化处理（如日期转换）。
   * @param {any} json - 包含初始化数据的 JSON 对象。
   * @returns {void}
   */
  fromJsonFormat(json: any): void;

  /**
   * @method fromJsonDefaultData
   * @description 初始化数据对象为默认值，通常用于重置或创建新实例时使用。
   * @returns {void}
   */
  fromDefaultJson(): void;

  /**
   * @method toJson
   * @description 将当前数据对象序列化为 JSON 对象。
   * @returns {any} - 序列化后的 JSON 数据。
   */
  toJson(): any;

  /**
   * @method toJsonFormatDate
   * @description 将当前数据对象序列化为 JSON 对象，并对特定字段（如日期）进行格式化处理。
   * @returns {any} - 格式化后的 JSON 数据。
   */
  toJsonFormat(): any;

  /**
   * @method filterJsonDataExclude
   * @description 排除filterField中指定的 JSON 数据，返回过滤后的数据对象。
   * @param {any} json - 需要过滤的 JSON 数据。
   * @param {any[]} filterField - 需要排除的字段列表。
   * @returns {any} - 过滤后的 JSON 数据。
   */
  filterJsonExclude(json: any, filterField: any[]): any;

  /**
   * @method filterJsonDataInclude
   * @description 包含filterField中指定的 JSON 数据，返回过滤后的数据对象。
   * @param {any} json - 需要过滤的 JSON 数据。
   * @param {any[]} filterField - 需要保留的字段列表。
   * @returns {any} - 过滤后的 JSON 数据。
   */
  filterJsonInclude(json: any, filterField: any[]): any;

  /**
   * @method clear
   * @description 清空当前数据对象的所有属性值，通常用于重置状态。
   * @returns {void}
   */
  clear(): void;
}
