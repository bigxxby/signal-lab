# Command: add-migration

Create a new Prisma migration after schema changes.

## Usage
`add-migration <migration_name>`

## Steps
1. Edit `apps/api/prisma/schema.prisma` with your changes
2. Run: `cd apps/api && npx prisma migrate dev --name <migration_name>`
3. Verify the generated SQL in `apps/api/prisma/migrations/`
4. Run `npx prisma generate` to update the client
5. Restart the API service: `docker compose restart api`
