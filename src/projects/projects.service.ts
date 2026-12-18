import { Injectable, NotFoundException } from '@nestjs/common';
import { ProjectsRepository } from './projects.repository.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly repo: ProjectsRepository) {}

  list(ownerId: number) {
    return this.repo.findAllForOwner(ownerId);
  }

  async get(id: number, ownerId: number) {
    const project = await this.repo.findOneForOwner(id, ownerId);
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  create(ownerId: number, name: string) {
    return this.repo.create(ownerId, name);
  }
}
