import { NestJsCommonTools } from "@/utils";
import DictionaryService from "./dictionary.service";

const { Controller, Get } = NestJsCommonTools;

@Controller("dictionaries")
export class DictionaryController {
  constructor(private readonly dictionaryService: DictionaryService) {}

  @Get()
  async getHelloDictionary(): Promise<string> {
    return await Promise.resolve("欢迎使用dictionary字典模块功能，祝您使用愉快");
  }
}
