/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { APPLICATION_CONFIG_TOKEN, PLATFORM_CONFIG_TOKEN, SYSTEM_CONFIG_TOKEN } from "./configs/configs.provider";
import { AppModule } from "./modules/app.module";
import GlobalExceptionFilter from "./shared/filters/global-exception.filter";
import GlobalInterceptor from "./shared/interceptors/global.interceptor";
import LoggingInterceptor from "./shared/interceptors/logging.interceptor";
import { NestJsCoreTools, NestJsSwaggerTools } from "./utils";

const { NestFactory } = NestJsCoreTools;

export default async function bootstrap(): Promise<Record<string, any>> {
  const app = await NestFactory.create(AppModule);
  const systemConfig = app.get<IConfigsTypes.SystemConfigInterface>(SYSTEM_CONFIG_TOKEN);
  const applicationConfig = app.get<IConfigsTypes.ApplicationConfigInterface>(APPLICATION_CONFIG_TOKEN);
  const platformConfig = app.get<IConfigsTypes.PlatformConfigInterface>(PLATFORM_CONFIG_TOKEN);

  /**
   * @function setGlobalPrefix
   * @description 设置全局访问前缀
   */
  function setGlobalPrefix() {
    app.setGlobalPrefix(`${applicationConfig.prefix}/${applicationConfig.version.split(".")[0]}`);
  }

  // 日志拦截器（里层）
  function enableLoggingInterceptor() {
    app.useGlobalInterceptors(new LoggingInterceptor());
  }

  // 全局拦截器（外层）
  function enableGlobalInterceptor() {
    app.useGlobalInterceptors(new GlobalInterceptor());
  }

  // 启用全局异常拦截器过滤
  function enableGlobalExceptionFilter() {
    app.useGlobalFilters(new GlobalExceptionFilter());
  }

  /**
   * @function enableSwaggerApiDoc
   * @description 启用Swagger Api 文档
   */
  function enableSwaggerApiDoc() {
    if (!systemConfig.swaggerConfig.enable) return;

    const { DocumentBuilder, SwaggerModule } = NestJsSwaggerTools;

    const swaggerConfig = new DocumentBuilder()
      .setTitle(systemConfig.nodeEnvConfig.NODE_PROJECT_NAME)
      .setDescription(`${systemConfig.nodeEnvConfig.NODE_PROJECT_NAME} API 接口文档`)
      .setVersion(applicationConfig.version)
      .setTermsOfService("服务条款链接（暂无）")
      .addServer("", "服务器描述", {})
      .setContact("Nebula星宇", "http://starry.vip", "zhangsan@example.com")
      .setLicense("星辉公会", "xxxxxx")
      .setExternalDoc("服务器外部链接", "url")
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);

    SwaggerModule.setup("/api/swagger", app, document);
  }

  /**
   * @function startServer
   * @description 启动应用服务
   */
  async function startServer() {
    await app.listen(Number(systemConfig.nodeEnvConfig.NODE_APP_PORT), () => {
      console.info(
        `应用已启动，访问地址：http://localhost:${systemConfig.nodeEnvConfig.NODE_APP_PORT}${applicationConfig.prefix}/${applicationConfig.version.split(".")[0]}`,
      );

      if (systemConfig.swaggerConfig.enable)
        console.info(`Swagger API 文档地址：http://localhost:${systemConfig.nodeEnvConfig.NODE_APP_PORT}/api/swagger`);
    });
  }

  return Promise.resolve({
    app,
    setGlobalPrefix,
    enableLoggingInterceptor,
    enableGlobalInterceptor,
    enableGlobalExceptionFilter,
    enableSwaggerApiDoc,
    startServer,
  });
}
