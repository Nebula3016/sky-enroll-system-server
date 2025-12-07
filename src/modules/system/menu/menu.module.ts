import { NestJsCommonTools } from "@/utils/index";
import { MenuController } from "./controller/menu.controller";
import MenuService from "./service/menu.service";

const { Module } = NestJsCommonTools;

@Module({
  controllers: [MenuController],
  providers: [MenuService],
  exports: [MenuService],
})
export default class MenuModule {}
