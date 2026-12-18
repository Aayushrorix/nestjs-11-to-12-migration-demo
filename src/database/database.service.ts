import { Inject, Injectable, Logger, OnApplicationShutdown, OnModuleInit } from '@nestjs/common';
import { Pool } from 'pg';
import { PG_POOL } from './database.constants.js';

@Injectable()
export class DatabaseService implements OnModuleInit, OnApplicationShutdown {
  private readonly logger = new Logger(DatabaseService.name);
  ready = false;

  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onModuleInit() {
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id serial PRIMARY KEY, email text NOT NULL UNIQUE, password_hash text NOT NULL);
      CREATE TABLE IF NOT EXISTS projects (
        id serial PRIMARY KEY, owner_id integer NOT NULL REFERENCES users(id),
        name text NOT NULL, created_at timestamp NOT NULL DEFAULT now());
      CREATE TABLE IF NOT EXISTS tasks (
        id serial PRIMARY KEY, project_id integer NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        title text NOT NULL, done boolean NOT NULL DEFAULT false);
    `);
    this.ready = true;
    this.logger.log('Tables ready');
  }

  async onApplicationShutdown() {
    await this.pool.end();
    this.logger.log('Pool closed');
  }
}
