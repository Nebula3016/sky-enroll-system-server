// 全局模块
import ConfigsModule from "@/configs/configs.module";
import DatabaseModule from "@/shared/database/database.module";

// 系统模块
import DictionaryModule from "./system/dictionary/dictionary.module";
import LogModule from "./system/log/log.module";
import MenuModule from "./system/menu/menu.module";
import PermissionModule from "./system/permission/permission.module";
import RoleModule from "./system/role/role.module";
import UserModule from "./system/user/user.module";
import TaskModule from "./system/task/task.module";
import TenantModule from "./system/tenant/tenant.module";

// 认证模块
import AuthModule from "./authentication/auth/auth.module";

// 业务模块

// TSTtest模块（保持原位置）
// import TSTtestModule from "@/modules/TSTtest/tsttest.module";

export default [
  ConfigsModule,
  DatabaseModule,

  DictionaryModule,
  LogModule,
  MenuModule,
  PermissionModule,
  RoleModule,
  UserModule,
  TaskModule,
  TenantModule,

  AuthModule,
];
