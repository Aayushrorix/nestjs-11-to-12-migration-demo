import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module.js';
import { TasksController } from './tasks.controller.js';

@Module({ imports: [ProjectsModule], controllers: [TasksController] })
export class TasksModule {}
