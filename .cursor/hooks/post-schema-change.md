# Hook: Post Schema Change

## Trigger
After modifying `apps/api/prisma/schema.prisma`.

## Purpose
Ensures Prisma client is regenerated and migrations are created after schema changes.

## Actions
1. Run `npx prisma generate` to update the TypeScript client
2. Prompt to create a migration: `npx prisma migrate dev --name <describe_change>`
3. Verify the API still compiles: `cd apps/api && npm run build`
4. Remind to restart Docker services if running: `docker compose restart api`
