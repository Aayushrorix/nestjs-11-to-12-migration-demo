import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { DEMO_USER } from '../src/seed/seed.service.js';
import { setupApp } from '../src/setup-app.js';

describe('Projects & Tasks API (e2e)', () => {
  let app: INestApplication;
  let token: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = setupApp(moduleRef.createNestApplication());
    await app.init();
    const res = await request(app.getHttpServer()).post('/auth/login').send(DEMO_USER).expect(201);
    token = res.body.accessToken;
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health reports the database as up', () =>
    request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect((res) => expect(res.body.details.database.status).toBe('up')));

  it('rejects requests without a token', () =>
    request(app.getHttpServer()).get('/projects').expect(401));

  it('validates the request body', () =>
    request(app.getHttpServer())
      .post('/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'x', extra: true })
      .expect(400));

  it('creates a project and a task, then completes the task', async () => {
    const server = app.getHttpServer();
    const auth = { Authorization: `Bearer ${token}` };
    const project = await request(server).post('/projects').set(auth).send({ name: 'Launch' }).expect(201);
    const task = await request(server)
      .post(`/projects/${project.body.id}/tasks`)
      .set(auth)
      .send({ title: 'Write the post' })
      .expect(201);
    const done = await request(server)
      .patch(`/projects/${project.body.id}/tasks/${task.body.id}`)
      .set(auth)
      .send({ done: true })
      .expect(200);
    expect(done.body.done).toBe(true);
  });

  it('validates task bodies with the Zod schema', async () => {
    const server = app.getHttpServer();
    const auth = { Authorization: `Bearer ${token}` };
    const project = await request(server).post('/projects').set(auth).send({ name: 'Zod check' }).expect(201);
    const bad = await request(server).post(`/projects/${project.body.id}/tasks`).set(auth).send({ title: '   ' });
    expect(bad.status).toBe(400);
    const ok = await request(server)
      .post(`/projects/${project.body.id}/tasks`)
      .set(auth)
      .send({ title: '  Trim me  ' })
      .expect(201);
    expect(ok.body.title).toBe('Trim me');
  });

  it('rejects a non-numeric id with the custom pipe', () =>
    request(app.getHttpServer()).get('/projects/abc').set('Authorization', `Bearer ${token}`).expect(400));
});
