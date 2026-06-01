import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Leaf, Plus, ShieldCheck, Mail, Phone, KeyRound } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Patient / Buyer Portal | The Real Farms" },
      { name: "description", content: "Secure login for buyers and patients. Track orders, view invoices and shipment status." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [mode, setMode] = useState<"email" | "otp">("email");

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden py-16 md:py-24">
        {/* Pharmacy-style 3D backdrop */}
        <div className="bg-orb-3d" aria-hidden />
        <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--leaf)_22%,transparent),transparent_55%),radial-gradient(circle_at_75%_85%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_55%)]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_1fr]">
          {/* Left: visual */}
          <div className="relative hidden lg:block">
            <div className="perspective-1000">
              <div className="preserve-3d rounded-3xl bg-hero-gradient p-10 text-primary-foreground shadow-2xl [transform:rotateY(-6deg)_rotateX(4deg)]">
                <div className="flex items-center gap-3">
                  <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-primary-foreground/15">
                    <Leaf className="h-6 w-6 text-leaf" />
                    <Plus className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-cross p-0.5 text-cross-foreground" />
                  </span>
                  <div>
                    <div className="font-display text-xl font-semibold">The Real Farms</div>
                    <div className="text-xs uppercase tracking-widest text-leaf">Secure portal</div>
                  </div>
                </div>
                <h2 className="mt-10 font-display text-4xl font-semibold leading-tight">
                  Welcome back.
                  <br />Your harvest is waiting.
                </h2>
                <p className="mt-4 text-primary-foreground/80">
                  Track containers in real time, download invoices, manage repeat orders and chat directly with your account farmer.
                </p>
                <ul className="mt-8 space-y-3 text-sm">
                  {["Live container tracking", "Invoice history & GST docs", "Reorder previous shipments", "Verified buyer chat"].map((x) => (
                    <li key={x} className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-leaf" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lift relative rounded-3xl border border-border bg-card/95 p-8 shadow-xl backdrop-blur md:p-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-3xl font-semibold">Patient / Buyer Login</h1>
                <p className="mt-1 text-sm text-muted-foreground">Access your tracking dashboard.</p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf/20 text-primary">
                <KeyRound className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-muted p-1 text-sm">
              <button
                type="button"
                onClick={() => setMode("email")}
                className={`rounded-full px-4 py-2 font-medium transition ${mode === "email" ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
              >
                <Mail className="mr-1.5 inline h-4 w-4" /> Email
              </button>
              <button
                type="button"
                onClick={() => setMode("otp")}
                className={`rounded-full px-4 py-2 font-medium transition ${mode === "otp" ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
              >
                <Phone className="mr-1.5 inline h-4 w-4" /> Phone OTP
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
              {mode === "email" ? (
                <>
                  <label className="block text-sm">
                    <span className="font-medium">Email</span>
                    <input type="email" required placeholder="you@company.com" className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium">Password</span>
                    <input type="password" required placeholder="••••••••" className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                  </label>
                </>
              ) : (
                <>
                  <label className="block text-sm">
                    <span className="font-medium">Phone number</span>
                    <input type="tel" required placeholder="+91 98765 43210" className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium">OTP</span>
                    <input inputMode="numeric" maxLength={6} placeholder="6-digit code" className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-center text-lg tracking-[0.5em] outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                  </label>
                </>
              )}
              <Button type="submit" size="lg" className="w-full">Sign in securely</Button>
            </form>

            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
            </div>
            <button type="button" className="lift flex w-full items-center justify-center gap-3 rounded-lg border border-border bg-background py-2.5 text-sm font-medium">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-cross text-cross-foreground text-[10px] font-bold">G</span>
              Continue with Google
            </button>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              New buyer? <Link to="/contact" className="font-medium text-primary hover:underline">Request access</Link>
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
