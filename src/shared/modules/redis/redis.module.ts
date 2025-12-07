import { NestJsCommonTools } from "@/utils";
import { RedisProvider } from "./redis.provider";
import { RedisService } from "./redis.service";

const { Global, Module } = NestJsCommonTools;

@Global()
@Module({
  imports: [],
  providers: [...RedisProvider.getRedisProviders(), RedisService],
  exports: [RedisService],
})
export default class RedisModule {}
