import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Leaf, Milk, Sprout, Wheat, Droplets, Flame, Snowflake,
  ShieldCheck, Globe2, Truck, Users, BadgeCheck, Phone, Mail,
  ArrowRight, MapPin,
} from "lucide-react";
import heroImg from "@/assets/hero-farms.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Real Farms — Premium Agricultural Exports to 23+ Countries" },
      { name: "description", content: "50+ years of farming excellence. Dairy, grains, oils, spices and dehydrated produce shipped from farm to global markets." },
      { property: "og:title", content: "The Real Farms — From Farm to Global Markets" },
      { property: "og:description", content: "Premium agricultural exports across 23+ countries — direct farmer-to-buyer supply chain." },
    ],
  }),
  component: Index,
});

const products = [
  { icon: Milk, name: "Dairy Products", desc: "Skimmed & full cream milk powder, butter, ghee, cheese, whey." },
  { icon: Sprout, name: "Plant-Based Produce", desc: "Farm-fresh fruits, vegetables and organic seasonal produce." },
  { icon: Wheat, name: "Cereals & Grains", desc: "Wheat, rice, maize, barley, millet, sorghum and oats." },
  { icon: Droplets, name: "Vegetable Oils", desc: "Sunflower, soybean, mustard, groundnut, sesame and palm oil." },
  { icon: Flame, name: "Spices", desc: "Turmeric, cumin, coriander, chilli, pepper, cardamom and more." },
  { icon: Snowflake, name: "Dehydrated Products", desc: "Onion, garlic and ginger flakes, powder, granules, minced." },
];

const strengths = [
  { icon: Globe2, label: "23+ Countries Served" },
  { icon: BadgeCheck, label: "Lab-Tested Quality" },
  { icon: Truck, label: "Bulk Container Logistics" },
  { icon: ShieldCheck, label: "Direct Farmer-to-Buyer" },
];

function useCount(target: number, start: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return n;
}

function Stat({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const n = useCount(value, start);
  return (
    <div className="group text-center perspective-1000">
      <div className="preserve-3d transition-transform duration-500 group-hover:[transform:rotateX(15deg)_rotateY(-10deg)_scale(1.08)]">
        <div className="font-display text-6xl md:text-7xl font-bold text-wheat tabular-nums stat-3d animate-spin-3d">
          {n}{suffix}
        </div>
      </div>
      <div className="mt-4 text-sm uppercase tracking-[0.18em] text-primary-foreground/80">{label}</div>
    </div>
  );
}

function Index() {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsIn, setStatsIn] = useState(false);
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStatsIn(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="absolute top-0 z-30 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 text-primary-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-wheat text-wheat-foreground">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">The Real Farms</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-primary-foreground/90 md:flex">
            <a href="#products" className="hover:text-wheat">Products</a>
            <a href="#about" className="hover:text-wheat">About</a>
            <a href="#tracking" className="hover:text-wheat">Tracking</a>
            <a href="#contact" className="hover:text-wheat">Contact</a>
          </nav>
          <Button variant="hero" size="sm">Request a Quote</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Sunrise over green farms with forest backdrop"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/55 to-primary/90" />
        {/* Floating leaves */}
        <Leaf className="absolute left-[8%] top-[28%] h-8 w-8 text-wheat/70 animate-float-leaf" style={{ animationDelay: "0s" }} />
        <Leaf className="absolute right-[12%] top-[40%] h-6 w-6 text-leaf/80 animate-float-leaf" style={{ animationDelay: "1.5s" }} />
        <Wheat className="absolute right-[6%] bottom-[22%] h-10 w-10 text-wheat/80 animate-wheat" />
        <Sprout className="absolute left-[14%] bottom-[18%] h-7 w-7 text-leaf animate-float-leaf" style={{ animationDelay: "3s" }} />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-32 pb-24">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-wheat/30 bg-primary-foreground/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-wheat backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-wheat" /> Est. 50+ Years
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-balance text-primary-foreground md:text-7xl lg:text-[5.5rem]">
            From Farm to <em className="not-italic text-wheat">Global Markets</em>, Naturally.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
            The Real Farms supplies premium dairy, grains, oils, spices and dehydrated produce
            to buyers across <strong className="text-wheat">23+ countries</strong> — direct from
            generations of trusted farmers.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="hero" size="xl">
              Request a Quote <ArrowRight />
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#products">Explore Products</a>
            </Button>
          </div>

          <div className="mt-16 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            {strengths.map((s) => (
              <div key={s.label} className="flex items-center gap-3 text-primary-foreground/90">
                <s.icon className="h-5 w-5 text-wheat" />
                <span className="text-sm font-medium leading-tight">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-earth">Who we are</span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Cultivating excellence for over half a century.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Built on generations of farming knowledge, The Real Farms has grown from a family of
              farmers into a global agricultural exporter. We source directly from farms, ensuring
              freshness, traceability and quality at every stage — from soil to shipping container.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Our mission is simple: deliver natural, premium agricultural products to international
              markets while supporting sustainable farming practices.
            </p>
            <div className="mt-10 flex gap-4">
              <Button size="lg">Our Story</Button>
              <Button variant="outline" size="lg">Quality Standards</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "Direct", v: "Farmer-to-buyer supply chain" },
              { k: "Tested", v: "Laboratory quality control" },
              { k: "Organic", v: "Naturally cultivated options" },
              { k: "Bulk", v: "Container-scale capacity" },
            ].map((c) => (
              <div key={c.k} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="font-display text-2xl font-semibold text-primary">{c.k}</div>
                <div className="mt-2 text-sm text-muted-foreground">{c.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="relative bg-secondary/40 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-end justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.25em] text-earth">What we export</span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
                Six product families. One standard of quality.
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Every shipment is lab-tested, custom packed and ready for bulk container export — minimum 2–3 tons.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.name}
                className="group hover-pop relative overflow-hidden rounded-2xl border border-border bg-card p-8"
              >
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground transition-all duration-500 group-hover:bg-wheat group-hover:text-wheat-foreground group-hover:scale-110 group-hover:rotate-6">
                  <p.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all">
                  Request samples <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-5">
          <Stat value={50} suffix="+" label="Years Farming" start={statsIn} />
          <Stat value={23} suffix="+" label="Countries" start={statsIn} />
          <Stat value={100} suffix="+" label="Global Buyers" start={statsIn} />
          <Stat value={5000} suffix="+" label="Tons Supplied" start={statsIn} />
          <Stat value={100} suffix="%" label="Quality Tested" start={statsIn} />
        </div>
      </section>

      {/* Tracking + Quality strip */}
      <section id="tracking" className="py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="rounded-3xl bg-hero-gradient p-10 text-primary-foreground md:p-14">
            <span className="text-xs uppercase tracking-[0.25em] text-wheat">Container Tracking</span>
            <h3 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
              Know exactly where your shipment is — at every port.
            </h3>
            <p className="mt-4 text-primary-foreground/80">
              Login with Gmail or phone OTP to access your dashboard: order history, invoices,
              live container status and real-time logistics updates.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Order Confirmed", "Processing", "Packed", "Container Loaded", "Port Departure", "In Transit", "Customs Clearance", "Delivered"].map((s, i) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-wheat text-wheat-foreground text-[10px] font-bold">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <Button variant="hero" size="lg" className="mt-10">Customer Login <ArrowRight /></Button>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-earth">Quality you can trust</span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Every batch, laboratory tested before it leaves the farm.
            </h2>
            <ul className="mt-8 space-y-4">
              {[
                "Strict quality control & laboratory analysis",
                "Hygienic processing facilities",
                "International standards compliance",
                "Full product traceability & documentation",
                "Custom packaging for global retailers",
              ].map((q) => (
                <li key={q} className="flex gap-3 text-base">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bulk + CTA */}
      <section className="bg-secondary/40 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <span className="text-xs uppercase tracking-[0.25em] text-earth">Bulk supply</span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight">
                Built for container-scale orders.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Minimum order quantity 2–3 tons. Maximum: unlimited.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-2 md:grid-cols-3">
              {["Importers", "Distributors", "Wholesalers", "Food Manufacturers", "Retail Chains", "Hospitality"].map((c) => (
                <div key={c} className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-medium">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
            Let's grow your supply chain.
          </h2>
          <p className="mt-5 text-lg text-primary-foreground/80">
            Tell us your product, quantity and destination — we'll get back with pricing and a packaging proposal within 24 hours.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="xl">Request a Quote</Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="mailto:info@therealfarms.com">
                <Mail />
                <span>info@therealfarms.com</span>
              </a>
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-primary-foreground/70">
            <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-wheat" /> Direct Call</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-wheat" /> Exporting Worldwide</span>
            <span className="inline-flex items-center gap-2"><Globe2 className="h-4 w-4 text-wheat" /> WhatsApp Inquiry</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-semibold">The Real Farms</span>
          </div>
          <p className="text-sm italic text-muted-foreground">"Growing Trust, Delivering Quality Worldwide."</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#products" className="hover:text-primary">Products</a>
            <a href="#tracking" className="hover:text-primary">Tracking</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
