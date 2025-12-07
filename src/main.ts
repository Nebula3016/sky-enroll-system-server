/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-unused-vars */
import bootstrap from "./bootstrap";

(async () => {
  await bootstrap()
    .then(
      ({
        app,
        setGlobalPrefix,
        enableLoggingInterceptor,
        enableGlobalInterceptor,
        enableGlobalExceptionFilter,
        enableSwaggerApiDoc,
        startServer,
      }) => {
        setGlobalPrefix();
        enableLoggingInterceptor();
        enableGlobalInterceptor();
        enableGlobalExceptionFilter();
        enableSwaggerApiDoc();
        startServer();
      },
    )
    .catch(error => {
      console.error(error);
    });
})();
