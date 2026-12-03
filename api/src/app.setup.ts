import { type INestApplication, ValidationPipe } from '@nestjs/common';

/** Global request handling shared by the server (main.ts) and the e2e tests. */
export function configureApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
