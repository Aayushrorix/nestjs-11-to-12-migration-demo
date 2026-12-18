import { INestApplication, StandardSchemaValidationPipe, ValidationPipe } from '@nestjs/common';

export function setupApp(app: INestApplication) {
  app.useGlobalPipes(
    // class-validator DTOs (auth, projects) keep working...
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    // ...and routes that pass a Standard Schema (tasks) are validated by Zod.
    new StandardSchemaValidationPipe({ transform: true }),
  );
  app.enableShutdownHooks();
  return app;
}
