import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { envValidationSchema } from './config/env.validation.js';
import { DatabaseModule } from './database/database.module.js';
import { HealthModule } from './health/health.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { SeedModule } from './seed/seed.module.js';
import { TasksModule } from './tasks/tasks.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
      validationOptions: { libraryOptions: { abortEarly: true } },
    }),
    DatabaseModule,
    SeedModule,
    AuthModule,
    ProjectsModule,
    TasksModule,
    HealthModule,
  ],
})
export class AppModule {}
