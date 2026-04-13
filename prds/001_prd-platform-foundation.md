# PRD 001 — Platform Foundation

## Goal
Build a runnable platform baseline for Signal Lab with one-command startup and a clear separation of frontend, backend, and infrastructure.

## Scope
- `apps/web`: Next.js 14 app with Tailwind and shadcn/ui.
- `apps/api`: NestJS 10 app with Prisma and PostgreSQL.
- `docker-compose.yml`: orchestrates web, api, postgres, prometheus, loki, grafana.
- Shared local developer workflow via `docker compose up -d`.

## Functional Requirements
1. Web app is reachable at `http://localhost:3000`.
2. API is reachable at `http://localhost:3001`.
3. API health endpoint returns success.
4. PostgreSQL is initialized and API can persist scenario runs via Prisma.
5. Prisma migration is applied automatically on API startup.

## Non-Functional Requirements
- Startup time target: under 2 minutes on a typical laptop.
- No manual service-by-service startup steps.
- Build must pass for both apps with `npm run build`.

## Acceptance Criteria
- `docker compose up -d --build` creates all containers successfully.
- `POST /api/scenarios` persists a `ScenarioRun` row in PostgreSQL.
- `GET /api/scenarios` returns persisted runs in reverse chronological order.
