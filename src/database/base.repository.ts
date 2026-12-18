import { Inject, Optional } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB } from './database.constants.js';
import * as schema from './schema.js';

export const AUDIT_LOGGER = Symbol('AUDIT_LOGGER');

export interface AuditLogger {
  record(event: string, data: Record<string, unknown>): void;
}

export abstract class BaseRepository {
  constructor(
    @Inject(DB) protected readonly db: NodePgDatabase<typeof schema>,
    @Optional() @Inject(AUDIT_LOGGER) protected readonly audit?: AuditLogger,
  ) {}

  protected log(event: string, data: Record<string, unknown>) {
    this.audit?.record(event, data);
  }
}
