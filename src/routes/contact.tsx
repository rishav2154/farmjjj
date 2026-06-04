import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, MessageCircle, Globe2, Building2, Clock, Truck } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Real Farms" },
      { name: "description", content: "Request a quote, samples or pricing. Exporting premium agricultural products to 23+ countries." },
      { property: "og:title", content: "Contact — The Real Farms" },
      { property: "og:description", content: "Request a quote, samples or pricing." },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { icon: Mail, k: "Email", v: "Dhananjay.therealfarms@gmail.com", href: "mailto:Dhananjay.therealfarms@gmail.com" },
  { icon: Phone, k: "Direct call", v: "+91 63521 58758", href: "tel:+916352158758" },
  { icon: MessageCircle, k: "WhatsApp", v: "Quick inquiry chat", href: "https://wa.me/qr/6MGJPUKZ3GL7N1" },
  { icon: Globe2, k: "Export desk", v: "Worldwide shipments", href: "#" },
];

const addresses = [
  {
    type: "Registered Office",
    icon: Building2,
    lines: [
      "THE REAL FARMS",
      "Plot No. 45, Agro Industrial Zone",
      "Near Rajkot Highway, Bhavnagar Road",
      "Rajkot – 360 003, Gujarat, India",
    ],
  },
  {
    type: "Processing & Warehouse",
    icon: Truck,
    lines: [
      "THE REAL FARMS",
      "Gate No. 7, Survey No. 128/3",
      "Kalavad Road, Dhoraji Taluka",
      "Rajkot – 360 410, Gujarat, India",
    ],
  },
];

function ContactPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="bg-orb-3d" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-earth">Contact</span>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
              Let's grow your <em className="not-italic text-primary">supply chain.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Tell us your product, quantity and destination — we'll come back with pricing
              and a packaging proposal within 24 hours.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {channels.map((c) => (
                <a key={c.k} href={c.href} className="lift group flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-leaf/20 text-primary transition-transform group-hover:scale-110 group-hover:rotate-6">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.k}</div>
                    <div className="font-medium">{c.v}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> Exporting from India to 23+ countries
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {addresses.map((addr) => (
                <div key={addr.type} className="lift rounded-2xl border border-border bg-card p-6 perspective-1000">
                  <div className="preserve-3d transition-transform duration-500 hover:[transform:rotateX(4deg)_rotateY(-3deg)]">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-leaf/20 text-primary">
                        <addr.icon className="h-5 w-5" />
                      </span>
                      <div className="text-xs font-semibold uppercase tracking-widest text-primary">{addr.type}</div>
                    </div>
                    <div className="mt-4 space-y-1 text-sm text-muted-foreground leading-relaxed">
                      {addr.lines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-leaf/20 text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="text-xs font-semibold uppercase tracking-widest text-primary">Office Hours</div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-between rounded-lg bg-secondary/40 px-4 py-3">
                  <span>Monday – Saturday</span>
                  <span className="font-medium text-foreground">09:00 – 18:00 IST</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/40 px-4 py-3">
                  <span>Sunday</span>
                  <span className="font-medium text-foreground">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="lift rounded-3xl border border-border bg-card/95 p-8 shadow-xl backdrop-blur md:p-10">
            <h2 className="font-display text-2xl font-semibold">Request a quote</h2>
            <p className="mt-1 text-sm text-muted-foreground">We respond within 24 hours.</p>
            <div className="mt-6 grid gap-4">
              <label className="block text-sm">
                <span className="font-medium">Full name</span>
                <input required className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="font-medium">Email</span>
                  <input type="email" required className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                </label>
                <label className="block text-sm">
                  <span className="font-medium">Country</span>
                  <input required className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
                </label>
              </div>
              <label className="block text-sm">
                <span className="font-medium">Product & quantity</span>
                <textarea required rows={4} placeholder="e.g. 5 tons turmeric powder, 2 tons sunflower oil" className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <label className="block text-sm">
                <span className="font-medium">Remarks</span>
                <textarea rows={3} placeholder="Destination port, packaging preferences, timeline, certifications needed…" className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-leaf/40" />
              </label>
              <Button type="submit" size="lg">Send inquiry</Button>
            </div>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
