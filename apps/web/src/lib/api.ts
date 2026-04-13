const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export interface ScenarioType {
  id: string;
  name: string;
  description: string;
}

export interface ScenarioRun {
  id: string;
  scenario: string;
  status: string;
  duration: number | null;
  error: string | null;
  metadata: Record<string, any> | null;
  createdAt: string;
  updatedAt: string;
}

export const api = {
  getScenarioTypes: () => fetchApi<ScenarioType[]>("/api/scenarios/types"),
  runScenario: (scenario: string, params?: Record<string, any>) =>
    fetchApi<ScenarioRun>("/api/scenarios", {
      method: "POST",
      body: JSON.stringify({ scenario, params }),
    }),
  listRuns: () => fetchApi<ScenarioRun[]>("/api/scenarios"),
  getRun: (id: string) => fetchApi<ScenarioRun>(`/api/scenarios/${id}`),
};
