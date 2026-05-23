import { Link, useRouterState } from "@tanstack/react-router";
import { GraduationCap, Heart, Menu, Scale, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/colleges", label: "Colleges" },
  { to: "/compare", label: "Compare" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { favorites, compare } = useFavorites();
  const { location } = useRouterState();

  return (
    <header className="sticky top-0 z-50">
      <div className="glass-strong border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              Edu<span className="gradient-text">Verse</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => {
              const active =
                n.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-accent/60" />
                  )}
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-1 md:flex">
            <Link to="/compare">
              <Button variant="ghost" size="sm" className="rounded-full gap-1.5">
                <Scale className="h-4 w-4" />
                {compare.length > 0 && (
                  <span className="rounded-full bg-primary px-2 text-xs font-semibold text-primary-foreground">
                    {compare.length}
                  </span>
                )}
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="rounded-full gap-1.5">
              <Heart className="h-4 w-4" />
              {favorites.length > 0 && (
                <span className="rounded-full bg-rose-500 px-2 text-xs font-semibold text-white">
                  {favorites.length}
                </span>
              )}
            </Button>
            <ThemeToggle />
            <Button size="sm" className="rounded-full gradient-brand text-white hover:opacity-90 border-0">
              Sign in
            </Button>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {open && (
          <div className="border-t md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col p-3">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-accent"
                >
                  {n.label}
                </Link>
              ))}
              <Button className="mt-2 rounded-full gradient-brand text-white border-0">Sign in</Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
