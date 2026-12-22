# NestJS 11 to 12 Migration Demo

A small Projects & Tasks REST API, built on NestJS 11 and then upgraded to NestJS 12 one commit at a time. It goes with the Rorix Technologies blog post **"NestJS 11 to 12 Migration: A Tested Step-by-Step Guide"**.

The app uses PostgreSQL with Drizzle ORM, JWT auth with a global guard, class-validator DTOs, `@nestjs/config` with Joi validation, `@nestjs/terminus` health checks, Swagger, a custom pipe, lifecycle hooks and Jest unit and e2e tests.

## Branches

| Branch | What it contains |
| --- | --- |
| `v11` | The starting app on NestJS 11.2 and TypeScript 5.9 |
| `v12` | The same app on NestJS 12.7 and TypeScript 6, still CommonJS and Jest. Each fix is its own commit |
| `v12-esm` | Optional next step: the app switched to ESM, with Jest replaced by Vitest |

Compare the branches to see every change:

```bash
git diff v11 v12
git diff v12 v12-esm
```

## Upgrade commits on `v12`

1. Upgrade the local Nest CLI, schematics and TypeScript 6 (`nest upgrade` only exists in CLI 12)
2. Run `nest upgrade` (all `@nestjs/*` packages to v12, Joi 18, `libraryOptions` for config validation, Jest scripts)
3. TypeScript 6 `tsconfig` fixes, and the Terminus health indicator moved to `HealthIndicatorService`
4. Redeclare `@Optional()` in a subclass constructor
5. Add a TypeScript 7 type-check script
6. Optional: validate one module with Zod through Standard Schema

## Run it

Requires PostgreSQL. Node.js 20.19+ or 22.12+ runs the app. On the `v12` branch, Jest needs **Node.js 24.9+**.

```bash
cp .env.example .env   # set DATABASE_URL and JWT_SECRET
npm ci
npm run build
npm run start:prod     # http://localhost:3000/docs
npm test
npm run test:e2e       # uses the database in .env
```

Demo login: `demo@example.com` / `demo-password` (seeded on startup).

## Blog post

Read the full write-up on the Rorix Technologies blog: [NestJS 11 to 12 Migration: A Tested Step-by-Step Guide
](https://www.rorixtech.com/blogs/nestjs-11-to-12-migration-a-tested-step-by-step-guide)
