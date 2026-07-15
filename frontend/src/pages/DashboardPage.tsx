import { useEffect, useState } from "react";
import apiClient from "../api/client";
import PageHeader from "../components/ui/PageHeader";

type DashboardAlert = {
  username: string;
  trust_score: number;
  recommendation: string;
};

type DashboardResponse = {
  total_users: number;
  total_events: number;
  high_risk_users: number;
  average_trust_score: number;
  latest_alerts: DashboardAlert[];
};

const formatter = new Intl.NumberFormat("en-IN");

function formatNumber(value: number) {
  return formatter.format(value);
}

function formatScore(value: number) {
  return value.toFixed(2);
}

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchDashboard() {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const response = await apiClient.get<DashboardResponse>("/dashboard");

        if (isMounted) {
          setDashboard(response.data);
        }
      } catch {
        if (isMounted) {
          setErrorMessage("Unable to load dashboard data. Check that the backend is running.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Operational overview for trust posture, analyst queues, and evidence activity."
      />

      {isLoading ? (
        <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
          <div className="h-5 w-40 animate-pulse rounded bg-kavach-panel2" />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <div className="h-28 animate-pulse rounded-md bg-kavach-panel2" />
            <div className="h-28 animate-pulse rounded-md bg-kavach-panel2" />
            <div className="h-28 animate-pulse rounded-md bg-kavach-panel2" />
            <div className="h-28 animate-pulse rounded-md bg-kavach-panel2" />
          </div>
        </section>
      ) : errorMessage ? (
        <section className="rounded-lg border border-red-500/40 bg-red-950/30 p-6 text-red-100">
          <h3 className="text-lg font-semibold">Backend unavailable</h3>
          <p className="mt-2 text-sm text-red-200">{errorMessage}</p>
        </section>
      ) : dashboard ? (
        <div className="space-y-6">
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Users" value={formatNumber(dashboard.total_users)} />
            <StatCard label="Total Events" value={formatNumber(dashboard.total_events)} />
            <StatCard
              label="High Risk Users"
              value={formatNumber(dashboard.high_risk_users)}
            />
            <StatCard
              label="Average Trust Score"
              value={formatScore(dashboard.average_trust_score)}
            />
          </section>

          <section className="rounded-lg border border-kavach-border bg-kavach-panel p-6 shadow-glow">
            <div className="flex items-center justify-between border-b border-kavach-border pb-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-kavach-cyan">
                  SOC Queue
                </div>
                <h3 className="mt-2 text-lg font-semibold text-white">Latest Alerts</h3>
              </div>
              <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-3 py-2 text-xs font-medium text-slate-300">
                {dashboard.latest_alerts.length} active
              </div>
            </div>

            {dashboard.latest_alerts.length === 0 ? (
              <div className="py-8 text-sm text-slate-400">No stored trust alerts yet.</div>
            ) : (
              <div className="divide-y divide-kavach-border">
                {dashboard.latest_alerts.map((alert) => (
                  <div
                    key={alert.username}
                    className="grid gap-3 py-4 md:grid-cols-[1fr_auto_1.6fr] md:items-center"
                  >
                    <div>
                      <div className="font-medium text-white">{alert.username}</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">
                        Privileged identity
                      </div>
                    </div>
                    <div className="rounded-md border border-kavach-border bg-kavach-panel2 px-3 py-2 text-sm font-semibold text-kavach-amber">
                      {formatScore(alert.trust_score)}
                    </div>
                    <div className="text-sm text-slate-300">{alert.recommendation}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : null}
    </>
  );
}

type StatCardProps = {
  label: string;
  value: string;
};

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-lg border border-kavach-border bg-kavach-panel p-5 shadow-glow">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        {label}
      </div>
      <div className="mt-4 text-3xl font-semibold text-white">{value}</div>
    </div>
  );
}
