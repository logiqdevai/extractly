import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';
import { typedConfig } from './shared/config/app-config';
import { parseCorsUrls, resolveCorsOrigins } from './shared/config/cors';

async function bootstrap() {
  const json = ['1', 'true'].includes(
    (process.env.LOG_JSON ?? '').toLowerCase(),
  );
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({ json, colors: !json }),
    bufferLogs: true,
  });
  const config = typedConfig(app.get(ConfigService));
  const nodeEnv = config.get('NODE_ENV', { infer: true });

  configureApp(app);
  app.enableShutdownHooks();

  const http = app.getHttpAdapter().getInstance();
  http.disable('x-powered-by');
  http.set('trust proxy', 1);

  if (nodeEnv !== 'production') {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('Extractly API')
      .setDescription(
        'Documents to Excel: templates, batches, documents, review and exports',
      )
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    SwaggerModule.setup(
      'api',
      app,
      SwaggerModule.createDocument(app, swaggerConfig),
    );
  }

  app.enableCors({
    origin: resolveCorsOrigins({
      nodeEnv,
      corsUrls: parseCorsUrls(config.get('CORS_URLS', { infer: true })),
      appUrl: config.get('APP_URL', { infer: true }),
      landingUrl: config.get('LANDING_URL', { infer: true }),
    }),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Content-Disposition'],
  });

  await app.listen(config.get('PORT', { infer: true }));
}
void bootstrap();
