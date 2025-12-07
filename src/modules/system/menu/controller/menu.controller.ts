import { NestJsCommonTools } from "@/utils";
import MenuService from "../service/menu.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("menus")
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  /** 欢迎使用菜单模块 */
  @Get()
  getHelloMenu(): string {
    return "欢迎使用菜单模块功能，祝您使用愉快";
  }

  /** 获取菜单列表 */
  @Get("list")
  getMenuList(): string {
    return this.menuService.getMenuList();
  }

  /** 获取菜单详情 */
  @Get("detail")
  getMenuDetail(): string {
    return this.menuService.getMenuDetail();
  }
}
