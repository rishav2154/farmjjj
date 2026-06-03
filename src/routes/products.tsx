import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Milk, Sprout, Wheat, Droplets, Flame, Snowflake, ArrowRight, Stethoscope, MapPin, Phone, Mail, Building2, Truck } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Dairy, Grains, Oils, Spices | The Real Farms" },
      { name: "description", content: "Six premium agricultural product families. Lab-tested, custom-packed and ready for bulk container export." },
      { property: "og:title", content: "Products — The Real Farms" },
      { property: "og:description", content: "Six premium agricultural product families, lab-tested and export-ready." },
    ],
  }),
  component: ProductsPage,
});

const products = [
  { icon: Milk, name: "Dairy Products", desc: "Skimmed & full cream milk powder, butter, ghee, cheese, whey." },
  { icon: Sprout, name: "Farm-Fresh Produce", desc: "Hand-picked seasonal fruits, vegetables and organic greens." },
  { icon: Wheat, name: "Cereals & Grains", desc: "Wheat, rice, maize, barley, millet, sorghum and oats." },
  { icon: Droplets, name: "Cold-Pressed Oils", desc: "Sunflower, mustard, groundnut, sesame and coconut oils." },
  { icon: Flame, name: "Spices", desc: "Turmeric, cumin, coriander, chilli, pepper, cardamom and more." },
  { icon: Snowflake, name: "Dehydrated Harvest", desc: "Sun-dried onion, garlic and ginger flakes, powders and granules." },
  { icon: Stethoscope, name: "Animal Wellness", desc: "Livestock & poultry veterinary medicines, supplements and feed-grade additives." },
];

function ProductsPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="bg-orb-3d" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-earth">What we export</span>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Six product families. <em className="not-italic text-primary">One standard.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Every shipment is lab-tested, custom packed and ready for bulk container export — minimum 2–3 tons.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.name} className="group lift relative overflow-hidden rounded-2xl border border-border bg-card p-8 perspective-1000">
              <div className="preserve-3d transition-transform duration-500 group-hover:[transform:rotateX(8deg)_rotateY(-6deg)]">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground transition-all duration-500 group-hover:bg-leaf group-hover:scale-110 group-hover:rotate-6">
                  <p.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all">
                  Request samples <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <span className="text-xs uppercase tracking-[0.25em] text-earth">Bulk supply</span>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">Built for container-scale orders.</h2>
          <p className="mt-2 text-muted-foreground">Minimum order quantity 2–3 tons. Maximum: unlimited.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {["Importers", "Distributors", "Wholesalers", "Food Manufacturers", "Retail Chains", "Hospitality"].map((c) => (
              <div key={c} className="lift rounded-xl border border-border bg-card px-4 py-5 text-center text-sm font-medium">{c}</div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
