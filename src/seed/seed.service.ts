import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB } from '../database/database.constants.js';
import { DatabaseService } from '../database/database.service.js';
import * as schema from '../database/schema.js';

export const DEMO_USER = { email: 'demo@example.com', password: 'demo-password' };

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @Inject(DB) private readonly db: NodePgDatabase<typeof schema>,
    private readonly database: DatabaseService,
  ) {}

  // Relies on DatabaseService.onModuleInit having created the tables first.
  async onModuleInit() {
    this.logger.log(`Seeding (tables ready: ${this.database.ready})`);
    const passwordHash = await bcrypt.hash(DEMO_USER.password, 8);
    await this.db
      .insert(schema.users)
      .values({ email: DEMO_USER.email, passwordHash })
      .onConflictDoNothing();
  }
}
