import { NestJsCommonTools, NestJsSwaggerTools } from "@/utils";
import UserService from "../service/user.service";

const { Controller, Get, Post, Body, Put, Patch, Delete } = NestJsCommonTools;
const { ApiTags } = NestJsSwaggerTools;

@ApiTags("用户管理")
@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  /** 欢迎使用用户模块 */
  @Get()
  async getHelloUser(): Promise<string> {
    return await Promise.resolve("欢迎使用用户模块功能，祝您使用愉快");
  }

  /** 获取用户列表 */
  @Get("user-list")
  async getUserList(): Promise<any> {
    return await this.userService.getUserList();
  }

  /** 获取用户详情 */
  @Get("user-detail/:id")
  async getUserDetail(): Promise<any> {
    return await this.userService.getUserDetail();
  }

  /** 创建用户 */
  @Post("user-create")
  async createUser(): Promise<any> {
    return await this.userService.createUser();
  }

  /** 批量创建用户 */
  @Post("user-create-batch")
  async createUserBatch(): Promise<any> {
    return await Promise.resolve("批量创建用户");
  }

  /** 更新用户（全量式） */
  @Put("user-update-full")
  async updateUserFull(): Promise<any> {
    return await Promise.resolve("更新用户（全量式）");
  }

  /** 更新用户（增量式） */
  @Put("user-update-increment")
  async updateUserIncrement(): Promise<any> {
    return await Promise.resolve("更新用户（增量式）");
  }

  /** 批量更新用户（全量式） */
  @Patch("user-update-full-batch")
  async updateUserFullBatch(): Promise<any> {
    return await Promise.resolve("批量更新用户（全量式）");
  }

  /** 批量更新用户（增量式） */
  @Patch("user-update-increment-batch")
  async updateUserIncrementBatch(): Promise<any> {
    return await Promise.resolve("批量更新用户（增量式）");
  }

  /** 删除用户 */
  @Delete("user-delete")
  async deleteUser(): Promise<any> {
    return await Promise.resolve("删除用户");
  }

  /** 批量删除用户 */
  @Delete("user-delete-batch")
  async deleteUserBatch(): Promise<any> {
    return await Promise.resolve("批量删除用户");
  }
}
