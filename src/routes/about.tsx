import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Leaf, Sprout, ShieldCheck, Globe2, BadgeCheck, Truck, Heart, Award } from "lucide-react";
import ownerImg from "@/assets/founder-dhananjay.jpeg.asset.json";
import logo from "@/assets/real-farms-logo.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Real Farms | 50+ Years of Trusted Farming" },
      { name: "description", content: "Three generations of farming knowledge, now exporting premium agricultural produce to 23+ countries worldwide." },
      { property: "og:title", content: "About The Real Farms" },
      { property: "og:description", content: "Three generations of farming knowledge, now exporting premium agricultural produce to 23+ countries." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Heart, k: "Trust", v: "Direct relationships with farmers we've known for decades." },
  { icon: ShieldCheck, k: "Quality", v: "Every batch laboratory tested before it leaves the farm." },
  { icon: Sprout, k: "Sustainability", v: "Naturally cultivated, soil-first farming practices." },
  { icon: Globe2, k: "Global Reach", v: "Active export network across 23+ countries." },
  { icon: Truck, k: "Logistics", v: "Container-scale capacity with real-time tracking." },
  { icon: Award, k: "Standards", v: "International certifications and full traceability." },
];

const timeline = [
  { year: "1974", title: "Family farm founded", desc: "Our grandfather plants the first cooperative fields." },
  { year: "1998", title: "Regional supply", desc: "Expanded into dairy, grains and dehydrated produce for domestic supply." },
  { year: "2015", title: "Quality lab", desc: "Opened in-house testing facility for export compliance." },
  { year: "2021", title: "Global exports begin", desc: "First container shipments to 5 countries — now 23+." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="bg-orb-3d" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pt-20 pb-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-earth">Who we are</span>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
              Cultivating excellence for <em className="not-italic text-primary">over half a century.</em>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              The Real Farms began as a family of farmers in 1972 and grew into a global agricultural exporter.
              We source directly from farms, ensuring freshness, traceability and quality at every stage —
              from soil to shipping container.
            </p>
          </div>
          <div className="relative perspective-1000 mx-auto">
            <img src={logo.url} alt="The Real Farms logo" width={520} height={520} loading="lazy"
              className="preserve-3d h-80 w-80 object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)] transition-transform duration-700 hover:[transform:rotateY(-12deg)_rotateX(6deg)_scale(1.05)] md:h-[28rem] md:w-[28rem]" />
            <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-leaf/30 via-wheat/30 to-primary/20 blur-2xl" aria-hidden />
          </div>
        </div>
      </section>

      {/* Founder / Owner showcase */}
      <section className="relative py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div className="perspective-1000">
            <div className="preserve-3d relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl transition-transform duration-700 hover:[transform:rotateY(8deg)_rotateX(-4deg)]">
              <img src={ownerImg.url} alt="Dhananjay Sandipbhai Parmar, founder of The Real Farms" width={1024} height={1024} loading="lazy" className="h-[28rem] w-full object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-6 text-primary-foreground">
                <div className="font-display text-2xl font-semibold">Dhananjay Sandipbhai Parmar</div>
                <div className="text-xs uppercase tracking-widest text-leaf">Founder · Third-generation farmer</div>
              </div>
            </div>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-earth">Meet the owner</span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
              "Every container carries <em className="not-italic text-primary">our family name.</em>"
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Three generations ago, my grandfather planted the first cooperative fields with five neighbouring families.
              Today those same families — and dozens more — supply our buyers in 23 countries.
              I still walk the rows myself before every export.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="lift rounded-xl border border-border bg-card p-4 text-center">
                <div className="font-display text-2xl font-bold text-primary">3rd</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Generation</div>
              </div>
              <div className="lift rounded-xl border border-border bg-card p-4 text-center">
                <div className="font-display text-2xl font-bold text-wheat">1972</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Established</div>
              </div>
              <div className="lift rounded-xl border border-border bg-card p-4 text-center">
                <div className="font-display text-2xl font-bold text-earth">50+</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Farm families</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values 3D grid */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <article key={v.k} className="lift group rounded-2xl border border-border bg-card p-8 perspective-1000">
              <div className="preserve-3d transition-transform duration-500 group-hover:[transform:rotateY(-8deg)_rotateX(6deg)]">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-leaf/20 text-primary transition-transform group-hover:scale-110 group-hover:rotate-6">
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold">{v.k}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.v}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <span className="text-xs uppercase tracking-[0.25em] text-earth">Our journey</span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">From a single field to 23+ countries.</h2>
          <ol className="relative mt-12 space-y-10 border-l-2 border-leaf/40 pl-8">
            {timeline.map((t) => (
              <li key={t.year} className="lift relative rounded-xl bg-card p-6 shadow-sm">
                <span className="absolute -left-[2.6rem] grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground font-display text-sm font-bold shadow-md">
                  {t.year.slice(-2)}
                </span>
                <div className="text-xs uppercase tracking-widest text-earth">{t.year}</div>
                <h3 className="mt-1 font-display text-xl font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Leaf className="mx-auto h-10 w-10 text-leaf" />
          <blockquote className="mt-6 font-display text-3xl font-medium leading-tight md:text-4xl">
            "We don't ship commodities. We ship the trust of farmers who've worked
            the same land for three generations."
          </blockquote>
          <div className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground">
            <BadgeCheck className="h-4 w-4 text-leaf" /> The Real Farms
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild><Link to="/products">Browse Products</Link></Button>
            <Button variant="outline" size="lg" asChild><Link to="/contact">Talk to Us</Link></Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
