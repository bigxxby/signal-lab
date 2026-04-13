#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$ROOT_DIR"

echo "[pre-commit-lint] checking for forbidden console.log usage..."
if grep -R --line-number "console\.log(" apps/api/src apps/web/src >/tmp/signal-lab-console-check.txt 2>/dev/null; then
  echo "Found console.log usage in source files:"
  cat /tmp/signal-lab-console-check.txt
  exit 1
fi

echo "[pre-commit-lint] checking observability coverage in scenario service..."
if ! grep -q "Sentry\.captureException" apps/api/src/scenario/scenario.service.ts; then
  echo "Scenario error path must report to Sentry."
  exit 1
fi

if ! grep -Eq "logger\.(info|warn|error)" apps/api/src/scenario/scenario.service.ts; then
  echo "Scenario service must emit structured logs via logger."
  exit 1
fi

echo "[pre-commit-lint] OK"
