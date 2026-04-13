# Hook: Pre-commit Lint Check

## Trigger
Before committing code changes.

## Purpose
Ensures no `console.log` statements exist in production code and that all new service methods include observability calls.

## Check
1. Search for `console.log` in `apps/api/src/` and `apps/web/src/` — flag any occurrences
2. Verify new service methods include `logger.*` calls
3. Verify error paths include `Sentry.captureException`

## Auto-fix
Replace `console.log` with appropriate `logger.info/warn/error` calls.
