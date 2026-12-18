import { Body, Controller, Get, Inject, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { and, eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { AuthUser } from '../auth/jwt-auth.guard.js';
import { ParsePositiveIntPipe } from '../common/parse-positive-int.pipe.js';
import { DB } from '../database/database.constants.js';
import * as schema from '../database/schema.js';
import { ProjectsService } from '../projects/projects.service.js';
import type { CreateTaskInput, UpdateTaskInput } from './task.schema.js';
import { createTaskSchema, updateTaskSchema } from './task.schema.js';

@ApiTags('tasks')
@ApiBearerAuth()
@Controller('projects/:projectId/tasks')
export class TasksController {
  constructor(
    @Inject(DB) private readonly db: NodePgDatabase<typeof schema>,
    private readonly projects: ProjectsService,
  ) {}

  @Get()
  async list(@Param('projectId', ParsePositiveIntPipe) projectId: number, @CurrentUser() user: AuthUser) {
    await this.projects.get(projectId, user.sub);
    return this.db.select().from(schema.tasks).where(eq(schema.tasks.projectId, projectId));
  }

  @Post()
  async create(
    @Param('projectId', ParsePositiveIntPipe) projectId: number,
    @Body({ schema: createTaskSchema }) dto: CreateTaskInput,
    @CurrentUser() user: AuthUser,
  ) {
    await this.projects.get(projectId, user.sub);
    const [task] = await this.db.insert(schema.tasks).values({ projectId, title: dto.title }).returning();
    return task;
  }

  @Patch(':id')
  async update(
    @Param('projectId', ParsePositiveIntPipe) projectId: number,
    @Param('id', ParsePositiveIntPipe) id: number,
    @Body({ schema: updateTaskSchema }) dto: UpdateTaskInput,
    @CurrentUser() user: AuthUser,
  ) {
    await this.projects.get(projectId, user.sub);
    const [task] = await this.db
      .update(schema.tasks)
      .set({ done: dto.done })
      .where(and(eq(schema.tasks.id, id), eq(schema.tasks.projectId, projectId)))
      .returning();
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }
}
