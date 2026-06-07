import { useEffect, useState } from "react";
import { getShipments, updateTracking } from "@/lib/api";
import { ArrowRight, CircleCheck as CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATUSES = [
  "Order Confirmed", "Processing", "Packed", "Container Loaded",
  "Port Departure", "In Transit", "Customs Clearance", "Delivered",
];

const statusStepIndex: Record<string, number> = Object.fromEntries(STATUSES.map((s, i) => [s, i]));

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

interface Shipment {
  id: number;
  container_number: string;
  buyer_name: string;
  product_name: string;
  status: string;
}

export default function AdminTracking() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [selected, setSelected] = useState<Shipment | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    getShipments("limit=100")
      .then((res) => { setShipments(res.shipments); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleUpdate = async () => {
    if (!selected || !newStatus) return;
    setUpdating(true);
    setMessage(null);
    try {
      await updateTracking({
        shipment_id: selected.id,
        status: newStatus,
        location: location || undefined,
        notes: notes || undefined,
      });
      setMessage({ type: "success", text: `Status updated to "${newStatus}"` });
      setShipments((prev) =>
        prev.map((s) => s.id === selected.id ? { ...s, status: newStatus } : s),
      );
      setSelected({ ...selected, status: newStatus });
      setNewStatus("");
      setLocation("");
      setNotes("");
    } catch (err) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Failed" });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Tracking Management</h1>
        <p className="mt-1 text-sm text-muted-foreground">Update shipment tracking statuses</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* Shipment list */}
        <div className="rounded-xl border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Shipments</h2>
          </div>
          <div className="max-h-[60vh] overflow-y-auto divide-y divide-border/50">
            {loading ? (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">Loading...</div>
            ) : shipments.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">No shipments</div>
            ) : shipments.map((s) => (
              <button
                key={s.id}
                onClick={() => { setSelected(s); setNewStatus(""); setMessage(null); }}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/20 ${selected?.id === s.id ? "bg-primary/5" : ""}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs">{s.container_number}</div>
                  <div className="truncate text-sm">{s.buyer_name} — {s.product_name}</div>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[s.status]}`}>
                  {s.status}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Status update panel */}
        <div className="rounded-xl border border-border bg-card p-6">
          {!selected ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <ArrowRight className="mb-3 h-8 w-8 rotate-90" />
              <p className="text-sm">Select a shipment to update tracking</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-lg font-semibold">{selected.container_number}</h2>
                <p className="text-sm text-muted-foreground">{selected.buyer_name} — {selected.product_name}</p>
              </div>

              {/* Current status progress */}
              <div className="space-y-2">
                {STATUSES.map((s) => {
                  const currentIdx = statusStepIndex[selected.status] ?? 0;
                  const stepIdx = statusStepIndex[s];
                  const done = stepIdx <= currentIdx;
                  return (
                    <div key={s} className="flex items-center gap-3">
                      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs ${done ? "bg-leaf text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                        {done ? <CheckCircle2 className="h-4 w-4" /> : stepIdx + 1}
                      </span>
                      <span className={`text-sm ${done ? "font-medium text-foreground" : "text-muted-foreground"}`}>{s}</span>
                    </div>
                  );
                })}
              </div>

              {/* Update form */}
              <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
                <h3 className="text-sm font-semibold">Update Status</h3>

                {message && (
                  <div className={`rounded-lg px-3 py-2 text-sm ${message.type === "success" ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" : "bg-destructive/10 text-destructive"}`}>
                    {message.text}
                  </div>
                )}

                <label className="block text-sm">
                  <span className="font-medium">New Status *</span>
                  <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary">
                    <option value="">Select status...</option>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="font-medium">Location</span>
                  <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Mundra Port"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                </label>
                <label className="block text-sm">
                  <span className="font-medium">Notes</span>
                  <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional update notes"
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                </label>
                <Button onClick={handleUpdate} disabled={!newStatus || updating} className="w-full">
                  {updating ? "Updating..." : "Update Tracking Status"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
