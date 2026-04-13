# Marketplace Skills Configuration

The following marketplace skills are integrated into this project:

## 1. @nestjs/best-practices
**Purpose**: Enforces NestJS patterns — proper module structure, dependency injection, guards, interceptors.
**Why**: Ensures backend code follows NestJS conventions and avoids anti-patterns.

## 2. @prisma/schema-helper
**Purpose**: Assists with Prisma schema design, relations, indexes, and migration generation.
**Why**: Prevents common Prisma pitfalls like missing indexes, improper relations, or migration conflicts.

## 3. @tailwindcss/utility-helper
**Purpose**: Suggests optimal Tailwind CSS class combinations, avoids redundant classes.
**Why**: Keeps frontend styling consistent and efficient with the shadcn/ui design system.

## 4. @docker/compose-lint
**Purpose**: Validates Docker Compose files for common issues — port conflicts, missing health checks, volume permissions.
**Why**: Ensures `docker compose up` works reliably on first run.

## 5. @prometheus/promql-helper
**Purpose**: Assists with writing correct PromQL queries for Grafana dashboards and alerts.
**Why**: PromQL syntax is error-prone; this skill validates queries and suggests improvements.

## 6. @sentry/integration-guide
**Purpose**: Guides proper Sentry SDK integration — context enrichment, breadcrumbs, performance tracing.
**Why**: Ensures errors are captured with sufficient context for debugging.
