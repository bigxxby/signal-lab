# Command: dev-up

Start the full development environment.

## Usage
Run this command to start all services locally.

## Steps
1. Run `docker compose up -d` from the project root
2. Wait for health checks to pass
3. Verify: `curl http://localhost:3001/health`
4. Open http://localhost:3000 (UI), http://localhost:3002 (Grafana), http://localhost:9090 (Prometheus)
