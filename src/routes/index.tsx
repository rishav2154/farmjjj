import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import {
  Leaf, Sprout, Wheat,
  ShieldCheck, Globe2, Truck, BadgeCheck,
  ArrowRight, Sun, User, Tractor, MapPinned,
} from "lucide-react";
import heroImg from "@/assets/farm-hero.jpg";
import logo from "@/assets/real-farms-logo.asset.json";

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
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Red barn at sunrise over rolling green farmland"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/40 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        {/* Floating leaves */}
        <Leaf className="absolute left-[8%] top-[28%] h-8 w-8 text-leaf/80 animate-float-leaf" style={{ animationDelay: "0s" }} />
        <Leaf className="absolute right-[12%] top-[40%] h-6 w-6 text-leaf/80 animate-float-leaf" style={{ animationDelay: "1.5s" }} />
        <Wheat className="absolute right-[6%] bottom-[22%] h-10 w-10 text-wheat animate-wheat" />
        <Sprout className="absolute left-[14%] bottom-[18%] h-7 w-7 text-leaf animate-float-leaf" style={{ animationDelay: "3s" }} />
        <Sun className="absolute left-[42%] top-[14%] h-7 w-7 text-wheat animate-float-leaf" style={{ animationDelay: "2s" }} />

        <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-center px-6 pt-20 pb-24">
          <img src={logo.url} alt="The Real Farms" width={180} height={180} className="mb-6 h-40 w-40 object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)] animate-pop-in transition-transform duration-700 hover:scale-105 hover:-rotate-2" />
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-leaf/40 bg-primary-foreground/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-leaf backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-wheat" /> Est. 1972 · 50+ Years of Farming
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-balance text-primary-foreground md:text-7xl lg:text-[5.5rem]">
            From Farm to <em className="not-italic text-leaf">Global Markets</em>, Naturally.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
            The Real Farms supplies premium dairy, grains, oils, spices and dehydrated produce
            to buyers across <strong className="text-leaf">23+ countries</strong> — direct from
            generations of trusted farmers.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">Request a Quote <ArrowRight /></Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/products">Explore Products</Link>
            </Button>
          </div>

          <div className="mt-16 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            {strengths.map((s) => (
              <div key={s.label} className="lift flex items-center gap-3 rounded-xl bg-primary-foreground/5 p-3 text-primary-foreground/90 backdrop-blur">
                <s.icon className="h-5 w-5 text-leaf" />
                <span className="text-sm font-medium leading-tight">{s.label}</span>
              </div>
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

      {/* Quick navigation to deeper pages */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {[
            { to: "/about" as const, title: "Our Story", desc: "50+ years of farming, three generations of trust.", Icon: User },
            { to: "/products" as const, title: "Product Catalogue", desc: "Six premium product families, lab-tested.", Icon: Tractor },
            { to: "/tracking" as const, title: "Live Tracking", desc: "Login to follow your container across ports.", Icon: MapPinned },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="lift group rounded-2xl border border-border bg-card p-8">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-leaf/20 text-primary transition-transform group-hover:rotate-6 group-hover:scale-110">
                <c.Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
