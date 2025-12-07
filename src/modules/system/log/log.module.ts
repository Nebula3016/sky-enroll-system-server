import { NestJsCommonTools } from "@/utils/index";
import { LogController } from "./log.controller";
import LogService from "./log.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [LogController],
  providers: [LogService],
  exports: [LogService],
})
export default class LogModule {}
