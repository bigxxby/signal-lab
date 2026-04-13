# Code Style Rules

## TypeScript
- Strict mode enabled
- Prefer `interface` over `type` for object shapes
- Use explicit return types on exported functions
- No `any` — use `unknown` and narrow

## NestJS
- One module per feature directory
- Controllers handle HTTP only — delegate logic to services
- Use constructor injection, never property injection
- DTOs in `dto/` subdirectory with class-validator decorators

## React / Next.js
- "use client" directive only on interactive components
- Colocate components in `src/components/`
- Use TanStack Query for all server state
- Use React Hook Form + zod for forms
- shadcn/ui components in `src/components/ui/`

## Naming
- Files: kebab-case (`scenario.service.ts`, `run-scenario.dto.ts`)
- Classes: PascalCase
- Variables/functions: camelCase
- Constants: UPPER_SNAKE_CASE
