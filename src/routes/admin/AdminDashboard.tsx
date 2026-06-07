import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "@/lib/api";
import { Ship, ScrollText, TrendingUp, ArrowRight } from "lucide-react";

interface DashboardData {
  totalShipments: number;
  totalAuditLogs: number;
  statusCounts: Record<string, number>;
  recentShipments: Array<{
    id: number;
    container_number: string;
    buyer_name: string;
    product_name: string;
    status: string;
    created_at: string;
  }>;
}

const statusColors: Record<string, string> = {
  "Order Confirmed": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Processing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  Packed: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  "Container Loaded": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  "Port Departure": "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300",
  "In Transit": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  "Customs Clearance": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  Delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
};

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
        Failed to load dashboard: {error}
      </div>
    );
  }

  if (!data) {
    return <div className="text-muted-foreground">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Shipment tracking overview</p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <Ship className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold tabular-nums">{data.totalShipments}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Total Shipments</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-leaf/20 text-leaf">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold tabular-nums">{data.totalAuditLogs}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Audit Events</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-wheat/20 text-wheat">
              <ScrollText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold tabular-nums">{Object.keys(data.statusCounts).length}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Active Statuses</div>
            </div>
          </div>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="font-display text-lg font-semibold">Status Breakdown</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(data.statusCounts).map(([status, count]) => (
            <div key={status} className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
              <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[status] || "bg-muted text-muted-foreground"}`}>
                {status}
              </span>
              <span className="text-lg font-bold tabular-nums">{count}</span>
            </div>
          ))}
          {Object.keys(data.statusCounts).length === 0 && (
            <p className="text-sm text-muted-foreground">No shipments yet.</p>
          )}
        </div>
      </div>

      {/* Recent shipments */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Recent Shipments</h2>
          <Link to="/admin/shipments" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-widest text-muted-foreground">
                <th className="pb-3 pr-4">Container</th>
                <th className="pb-3 pr-4">Buyer</th>
                <th className="pb-3 pr-4">Product</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.recentShipments.map((s) => (
                <tr key={s.id} className="border-b border-border/50 last:border-0">
                  <td className="py-3 pr-4 font-mono text-xs">{s.container_number}</td>
                  <td className="py-3 pr-4">{s.buyer_name}</td>
                  <td className="py-3 pr-4">{s.product_name}</td>
                  <td className="py-3">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[s.status] || "bg-muted text-muted-foreground"}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
              {data.recentShipments.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-muted-foreground">No shipments yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
