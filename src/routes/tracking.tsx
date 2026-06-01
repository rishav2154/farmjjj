import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Search, Ship, BadgeCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "Container Tracking — The Real Farms" },
      { name: "description", content: "Track your container from farm to port to destination. Real-time logistics updates for every shipment." },
      { property: "og:title", content: "Container Tracking — The Real Farms" },
      { property: "og:description", content: "Real-time logistics updates for every shipment." },
    ],
  }),
  component: TrackingPage,
});

const steps = ["Order Confirmed", "Processing", "Packed", "Container Loaded", "Port Departure", "In Transit", "Customs Clearance", "Delivered"];

function TrackingPage() {
  const [code, setCode] = useState("");
  const [active, setActive] = useState<number | null>(null);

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
            onSubmit={(e) => { e.preventDefault(); setActive(Math.min(steps.length - 1, (code.length * 13) % steps.length + 2)); }}
            className="mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-full bg-background/95 p-2 shadow-2xl"
          >
            <Search className="ml-3 h-5 w-5 text-muted-foreground" />
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter container number e.g. TRFU1234567"
              className="flex-1 bg-transparent px-2 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" variant="hero" size="sm">Track <ArrowRight /></Button>
          </form>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-sm">
            <div className="flex items-center gap-3">
              <Ship className="h-6 w-6 text-primary" />
              <h2 className="font-display text-2xl font-semibold">Shipment Status</h2>
              {code && <span className="ml-auto rounded-full bg-leaf/20 px-3 py-1 text-xs font-medium text-primary">#{code.toUpperCase()}</span>}
            </div>
            <ol className="mt-8 space-y-4">
              {steps.map((s, i) => {
                const done = active !== null && i <= active;
                return (
                  <li key={s} className="lift flex items-center gap-4 rounded-xl border border-border bg-background/60 p-4">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors ${done ? "bg-leaf text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      {done ? <BadgeCheck className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className={`font-medium ${done ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                  </li>
                );
              })}
            </ol>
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
