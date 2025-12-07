import { NestJsCommonTools } from "@/utils/index";
import { DictionaryController } from "./dictionary.controller";
import DictionaryService from "./dictionary.service";

const { Module } = NestJsCommonTools;

@Module({
  imports: [],
  controllers: [DictionaryController],
  providers: [DictionaryService],
  exports: [DictionaryService],
})
export default class DictionaryModule {}
