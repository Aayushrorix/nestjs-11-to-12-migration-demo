import { Inject, Injectable, Optional } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { AUDIT_LOGGER, type AuditLogger, BaseRepository } from '../database/base.repository.js';
import { DB } from '../database/database.constants.js';
import * as schema from '../database/schema.js';

@Injectable()
export class ProjectsRepository extends BaseRepository {
  // NestJS 12: a subclass with its own constructor must redeclare @Optional().
  constructor(
    @Inject(DB) db: NodePgDatabase<typeof schema>,
    @Optional() @Inject(AUDIT_LOGGER) audit?: AuditLogger,
  ) {
    super(db, audit);
  }

  findAllForOwner(ownerId: number) {
    return this.db.select().from(schema.projects).where(eq(schema.projects.ownerId, ownerId));
  }

  async findOneForOwner(id: number, ownerId: number) {
    const [row] = await this.db
      .select()
      .from(schema.projects)
      .where(and(eq(schema.projects.id, id), eq(schema.projects.ownerId, ownerId)));
    return row;
  }

  async create(ownerId: number, name: string) {
    const [row] = await this.db.insert(schema.projects).values({ ownerId, name }).returning();
    this.log('project.created', { id: row.id });
    return row;
  }
}
