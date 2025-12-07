import { NestJsCommonTools } from "@/utils";

const { Injectable } = NestJsCommonTools;

@Injectable()
export default class UserService {
  constructor() {}

  /**
   * 获取用户列表
   * @param page 页码，默认为1
   * @param limit 每页数量，默认为10
   * @returns 用户列表
   */
  async getUserList(): Promise<any> {
    try {
      return Promise.resolve("成功获取用户列表");
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  /**
   * 根据ID获取用户详情
   * @param id 用户ID
   * @returns 用户详情
   */
  async getUserDetail(): Promise<any> {
    try {
      return Promise.resolve("成功获取用户详情");
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  /**
   * 创建用户
   * @param userCreateDto
   * @returns
   */
  async createUser(): Promise<any> {
    try {
      return Promise.resolve("成功创建用户");
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
