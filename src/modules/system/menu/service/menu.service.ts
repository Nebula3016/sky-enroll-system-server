import { NestJsCommonTools } from "@/utils";

const { Injectable } = NestJsCommonTools;

@Injectable()
export default class MenuService {
  constructor() {}

  getMenuList(): string {
    return "菜单列表功能待实现";
  }

  getMenuDetail(): string {
    return "菜单详情功能待实现";
  }

  createMenu(): string {
    return "创建菜单功能待实现";
  }

  updateMenu(): string {
    return "更新菜单功能待实现";
  }

  deleteMenu(): string {
    return "删除菜单功能待实现";
  }
}
