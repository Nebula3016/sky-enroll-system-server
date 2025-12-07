import { NestJsCommonTools } from "@/utils/index";
import { TaskController } from "./task.controller";
import TaskService from "./task.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService],
})
export default class TaskModule {}
