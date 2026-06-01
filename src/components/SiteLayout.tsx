import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Leaf, Plus } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { CursorPop } from "./CursorPop";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/tracking", label: "Tracking" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-pharmacy text-foreground">
      <CursorPop />
      {/* 3D backdrop orbs */}
      <div className="bg-orb-3d" aria-hidden />

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="relative grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
              <Leaf className="h-5 w-5" />
              <Plus className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-cross p-0.5 text-cross-foreground" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight">The Real Farms</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="text-muted-foreground transition-colors hover:text-primary data-[status=active]:text-primary data-[status=active]:font-semibold"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground shadow-sm transition-transform hover:scale-105 sm:inline-flex"
            >
              Patient / Buyer Login
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">{children}</main>

      <footer className="relative z-10 border-t border-border bg-card/80 py-10 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-semibold">The Real Farms</span>
          </div>
          <p className="text-sm italic text-muted-foreground">"Growing Trust, Delivering Quality Worldwide."</p>
          <nav className="flex gap-5 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-primary">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
