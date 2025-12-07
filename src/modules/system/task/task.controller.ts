import { NestJsCommonTools } from "@/utils";
import TaskService from "./task.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("tasks")
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  async getHelloTask(): Promise<string> {
    return await Promise.resolve("欢迎使用task任务模块功能，祝您使用愉快");
  }
}
