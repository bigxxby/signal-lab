export default function GrafanaPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-6 px-4">
        <h1 className="text-2xl font-semibold mb-3">Grafana Dashboard</h1>
        <p className="text-sm text-muted-foreground mb-4">
          Embedded Signal Lab dashboard. Direct Grafana access is also available at
          {" "}
          <a
            className="underline"
            href="http://localhost:3002"
            target="_blank"
            rel="noopener noreferrer"
          >
            http://localhost:3002
          </a>.
        </p>
        <div className="w-full h-[calc(100vh-180px)] rounded-md border overflow-hidden bg-black/5">
          <iframe
            src="http://localhost:3002/d/signal-lab-main/signal-lab?orgId=1&refresh=5s"
            title="Signal Lab Grafana Dashboard"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </main>
  );
}
