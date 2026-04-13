#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
API_DIR="$ROOT_DIR/apps/api"

echo "[post-schema-change] regenerating Prisma client..."
cd "$API_DIR"
npx prisma generate

echo "[post-schema-change] validating API build..."
npm run build >/dev/null

echo "[post-schema-change] OK: prisma client regenerated and API build succeeds."
