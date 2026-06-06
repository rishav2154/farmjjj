import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { CursorPop } from "./CursorPop";
import logo from "@/assets/real-farms-logo.asset.json";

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
            <img src={logo.url} alt="The Real Farms logo" width={56} height={56} className="h-14 w-14 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.25)] transition-transform hover:scale-110 hover:-rotate-3" />
            <span className="font-display text-base font-semibold tracking-tight">The Real Farms</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `transition-colors hover:text-primary ${isActive ? "text-primary font-semibold" : "text-muted-foreground"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground shadow-sm transition-transform hover:scale-105 sm:inline-flex"
            >
              Buyer Login
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">{children}</main>

      <footer className="relative z-10 border-t border-border bg-card/80 py-10 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <img src={logo.url} alt="The Real Farms" width={44} height={44} className="h-11 w-11 object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.25)]" />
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
