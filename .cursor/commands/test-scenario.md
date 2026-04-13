# Command: test-scenario

Run a specific scenario and verify observability signals.

## Usage
`test-scenario <scenario_id>`

Example: `test-scenario system_error`

## Steps
1. Run: `curl -X POST http://localhost:3001/api/scenarios -H 'Content-Type: application/json' -d '{"scenario": "<scenario_id>"}'`
2. Check metrics: `curl http://localhost:3001/metrics | grep scenario`
3. Check Grafana dashboard at http://localhost:3002
4. For error scenarios, check Sentry for captured exceptions
