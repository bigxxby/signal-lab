# Stack Constraints

## Required Technologies — DO NOT substitute

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Next.js 14, shadcn/ui, Tailwind CSS, TanStack Query, React Hook Form | App router, "use client" for interactive components |
| Backend | NestJS 10 | Modules, controllers, services pattern |
| ORM | Prisma | Schema in `apps/api/prisma/schema.prisma` |
| Database | PostgreSQL 16 | Managed via Docker Compose |
| Metrics | Prometheus + prom-client | Exposed at `/metrics` |
| Logging | Winston + winston-loki | Structured JSON, sent to Loki |
| Errors | Sentry (@sentry/node) | Capture exceptions with context |
| Dashboards | Grafana | Provisioned dashboards in `grafana/` |
| Infra | Docker Compose | Single `docker-compose.yml` at root |

## Conventions

- Backend code in `apps/api/src/`, frontend in `apps/web/src/`
- Use barrel exports only at module level
- All API endpoints prefixed with `/api/`
- Use DTOs with class-validator for request validation
- Every new scenario must update metrics (counter, histogram) and emit structured logs
