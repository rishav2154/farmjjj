import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Search, Ship, BadgeCheck, ArrowRight, MapPin, Clock, Package } from "lucide-react";
import { getPublicTracking } from "@/lib/api";

const STEPS = ["Order Confirmed", "Processing", "Packed", "Container Loaded", "Port Departure", "In Transit", "Customs Clearance", "Delivered"];
const stepIndex = Object.fromEntries(STEPS.map((s, i) => [s, i]));

interface TrackingUpdate {
  status: string;
  location: string | null;
  notes: string | null;
  created_at: string;
}

interface Shipment {
  id: number;
  container_number: string;
  buyer_name: string;
  buyer_country: string | null;
  product_name: string;
  product_category: string;
  quantity: string;
  destination_port: string | null;
  origin_port: string;
  status: string;
  estimated_arrival: string | null;
  created_at: string;
}

export default function TrackingPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [updates, setUpdates] = useState<TrackingUpdate[]>([]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setShipment(null);
    setUpdates([]);
    try {
      const res = await getPublicTracking(code.trim().toUpperCase());
      setShipment(res.shipment);
      setUpdates(res.updates);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Tracking lookup failed");
    } finally {
      setLoading(false);
    }
  };

  const currentStepIndex = shipment ? stepIndex[shipment.status] ?? 0 : null;

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-hero-gradient py-20 text-primary-foreground">
        <div className="bg-orb-3d" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-leaf">Container Tracking</span>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-6xl">
            Where is your shipment, right now?
          </h1>
          <p className="mt-4 text-primary-foreground/80">
            Enter your container number to see live status, or login to view your full dashboard.
          </p>

          <form
            onSubmit={handleTrack}
            className="mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-full bg-background/95 p-2 shadow-2xl"
          >
            <Search className="ml-3 h-5 w-5 text-muted-foreground" />
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter container number e.g. TRFU1234567"
              className="flex-1 bg-transparent px-2 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" variant="hero" size="sm" disabled={loading}>
              {loading ? "Searching..." : "Track"} <ArrowRight />
            </Button>
          </form>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-sm">
            <div className="flex items-center gap-3">
              <Ship className="h-6 w-6 text-primary" />
              <h2 className="font-display text-2xl font-semibold">Shipment Status</h2>
              {shipment && (
                <span className="ml-auto rounded-full bg-leaf/20 px-3 py-1 text-xs font-medium text-primary">
                  #{shipment.container_number}
                </span>
              )}
            </div>

            {/* Error state */}
            {error && (
              <div className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* No search yet */}
            {!shipment && !error && !loading && (
              <div className="mt-8 flex flex-col items-center py-8 text-muted-foreground">
                <Package className="mb-3 h-10 w-10" />
                <p className="text-sm">Enter a container number above to track your shipment.</p>
              </div>
            )}

            {/* Shipment found */}
            {shipment && (
              <>
                {/* Shipment details */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-lg bg-secondary/40 px-4 py-3 text-sm">
                    <Package className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Product:</span>
                    <span className="font-medium">{shipment.product_name}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-secondary/40 px-4 py-3 text-sm">
                    <span className="text-muted-foreground">Quantity:</span>
                    <span className="font-medium">{shipment.quantity}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-secondary/40 px-4 py-3 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">From:</span>
                    <span className="font-medium">{shipment.origin_port}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-secondary/40 px-4 py-3 text-sm">
                    <MapPin className="h-4 w-4 text-wheat" />
                    <span className="text-muted-foreground">To:</span>
                    <span className="font-medium">{shipment.destination_port || "TBD"}</span>
                  </div>
                  {shipment.estimated_arrival && (
                    <div className="flex items-center gap-2 rounded-lg bg-secondary/40 px-4 py-3 text-sm sm:col-span-2">
                      <Clock className="h-4 w-4 text-leaf" />
                      <span className="text-muted-foreground">Estimated Arrival:</span>
                      <span className="font-medium">{new Date(shipment.estimated_arrival).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {/* Progress steps */}
                <ol className="mt-8 space-y-4">
                  {STEPS.map((s, i) => {
                    const done = currentStepIndex !== null && i <= currentStepIndex;
                    const updateForStep = updates.find((u) => u.status === s);
                    return (
                      <li key={s} className="lift flex items-center gap-4 rounded-xl border border-border bg-background/60 p-4">
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors ${done ? "bg-leaf text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                          {done ? <BadgeCheck className="h-4 w-4" /> : i + 1}
                        </span>
                        <div className="flex-1">
                          <span className={`font-medium ${done ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                          {updateForStep && (
                            <div className="mt-1 text-xs text-muted-foreground">
                              {updateForStep.location && <span className="mr-2">{updateForStep.location}</span>}
                              {updateForStep.created_at && <span>{new Date(updateForStep.created_at).toLocaleString()}</span>}
                              {updateForStep.notes && <div className="mt-0.5 italic">{updateForStep.notes}</div>}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild><Link to="/login">Login to Dashboard</Link></Button>
              <Button variant="outline" asChild><Link to="/contact">Talk to Logistics</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
