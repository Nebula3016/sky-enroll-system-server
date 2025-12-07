import { NestJsCommonTools, NestJsCoreTools, NestJsThrottlerTools } from "@/utils";

const { Module } = NestJsCommonTools;
const { APP_GUARD } = NestJsCoreTools;
const { ThrottlerGuard, ThrottlerModule } = NestJsThrottlerTools;

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        name: "limit-4s-3req",
        limit: 4,
        ttl: 1000,
      },
      {
        name: "limit-10s-20req",
        limit: 20,
        ttl: 10000,
      },
      {
        name: "limit-1m-60req",
        limit: 60,
        ttl: 60000,
      },
      {
        name: "limit-5m-300req",
        limit: 300,
        ttl: 300000,
      },
      {
        name: "limit-10m-600req",
        limit: 600,
        ttl: 600000,
      },
      {
        name: "limit-30m-1600req",
        limit: 1600,
        ttl: 1800000,
      },
      {
        name: "limit-1h-3000req",
        limit: 3000,
        ttl: 3600000,
      },
    ]),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
  exports: [],
})
export default class IThrottlerModule {}
