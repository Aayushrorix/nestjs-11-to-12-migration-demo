import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { ProjectsRepository } from './projects.repository.js';
import { ProjectsService } from './projects.service.js';

describe('ProjectsService', () => {
  let service: ProjectsService;
  const repo = { findAllForOwner: vi.fn(), findOneForOwner: vi.fn(), create: vi.fn() };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [ProjectsService, { provide: ProjectsRepository, useValue: repo }],
    }).compile();
    service = moduleRef.get(ProjectsService);
  });

  it('returns a project the user owns', async () => {
    repo.findOneForOwner.mockResolvedValue({ id: 1, ownerId: 7, name: 'Website' });
    await expect(service.get(1, 7)).resolves.toMatchObject({ name: 'Website' });
  });

  it('throws 404 for a project the user does not own', async () => {
    repo.findOneForOwner.mockResolvedValue(undefined);
    await expect(service.get(1, 8)).rejects.toBeInstanceOf(NotFoundException);
  });
});
