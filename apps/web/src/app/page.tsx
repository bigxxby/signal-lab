"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { api, ScenarioType, ScenarioRun } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RunForm {
  scenario: string;
}

function statusVariant(status: string) {
  switch (status) {
    case "completed": return "success" as const;
    case "failed": return "destructive" as const;
    case "running": return "warning" as const;
    default: return "secondary" as const;
  }
}

export default function Home() {
  const queryClient = useQueryClient();

  const { data: types = [] } = useQuery<ScenarioType[]>({
    queryKey: ["scenario-types"],
    queryFn: api.getScenarioTypes,
  });

  const { data: runs = [], isLoading: runsLoading } = useQuery<ScenarioRun[]>({
    queryKey: ["runs"],
    queryFn: api.listRuns,
    refetchInterval: 3000,
  });

  const mutation = useMutation({
    mutationFn: (scenario: string) => api.runScenario(scenario),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["runs"] });
    },
  });

  const { register, handleSubmit } = useForm<RunForm>();

  const onSubmit = (data: RunForm) => {
    mutation.mutate(data.scenario);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Signal Lab</h1>
          <p className="text-muted-foreground mt-2">
            Observability playground — run scenarios, generate signals, observe in Grafana
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Run Scenario */}
          <Card>
            <CardHeader>
              <CardTitle>Run Scenario</CardTitle>
              <CardDescription>Select and execute an observability scenario</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Scenario</label>
                  <select
                    {...register("scenario", { required: true })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {types.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                {types.length > 0 && (
                  <div className="space-y-2">
                    {types.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => mutation.mutate(t.id)}
                        disabled={mutation.isPending}
                        className="w-full text-left px-3 py-2 rounded-md border hover:bg-accent transition-colors text-sm"
                      >
                        <span className="font-medium">{t.name}</span>
                        <span className="block text-xs text-muted-foreground">{t.description}</span>
                      </button>
                    ))}
                  </div>
                )}
                <Button type="submit" className="w-full" disabled={mutation.isPending}>
                  {mutation.isPending ? "Running..." : "Run Selected"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Run History */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Run History</CardTitle>
              <CardDescription>Recent scenario executions</CardDescription>
            </CardHeader>
            <CardContent>
              {runsLoading ? (
                <p className="text-sm text-muted-foreground">Loading...</p>
              ) : runs.length === 0 ? (
                <p className="text-sm text-muted-foreground">No runs yet. Execute a scenario to get started.</p>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {runs.map((run) => (
                    <div key={run.id} className="flex items-center justify-between p-2 rounded border text-sm">
                      <div>
                        <span className="font-medium">{run.scenario}</span>
                        {run.duration && (
                          <span className="text-xs text-muted-foreground ml-2">{run.duration}ms</span>
                        )}
                      </div>
                      <Badge variant={statusVariant(run.status)}>{run.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Observability Links */}
          <Card>
            <CardHeader>
              <CardTitle>Observability</CardTitle>
              <CardDescription>Links to monitoring tools</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <a
                  href="/grafana"
                  className="flex items-center justify-between p-3 rounded-md border hover:bg-accent transition-colors"
                >
                  <div>
                    <span className="font-medium text-sm">Grafana</span>
                    <span className="block text-xs text-muted-foreground">Embedded dashboard view</span>
                  </div>
                  <span className="text-xs text-muted-foreground">/grafana</span>
                </a>
                <a
                  href="http://localhost:3001/metrics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-md border hover:bg-accent transition-colors"
                >
                  <div>
                    <span className="font-medium text-sm">Prometheus Metrics</span>
                    <span className="block text-xs text-muted-foreground">Raw metrics endpoint</span>
                  </div>
                  <span className="text-xs text-muted-foreground">:3001/metrics</span>
                </a>
                <a
                  href="http://localhost:9090"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-md border hover:bg-accent transition-colors"
                >
                  <div>
                    <span className="font-medium text-sm">Prometheus UI</span>
                    <span className="block text-xs text-muted-foreground">Query & explore metrics</span>
                  </div>
                  <span className="text-xs text-muted-foreground">:9090</span>
                </a>
                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">
                    Sentry errors are reported when running &quot;System Error&quot; or &quot;Validation Error&quot; scenarios.
                    Configure SENTRY_DSN in .env to enable.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
