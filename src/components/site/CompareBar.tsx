import { Link } from "@tanstack/react-router";
import { Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorites";
import { colleges } from "@/data/colleges";

export function CompareBar() {
  const { compare, toggleCompare, clearCompare } = useFavorites();
  if (compare.length === 0) return null;

  const items = compare
    .map((id) => colleges.find((c) => c.id === id))
    .filter(Boolean) as typeof colleges;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 px-3 sm:bottom-6">
      <div className="pointer-events-auto mx-auto flex max-w-3xl items-center gap-3 rounded-2xl glass-strong px-3 py-2 shadow-xl">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl gradient-brand text-white">
          <Scale className="h-4 w-4" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
          {items.map((c) => (
            <span
              key={c.id}
              className="flex shrink-0 items-center gap-1.5 rounded-full border bg-card/70 py-1 pl-2 pr-1 text-xs"
            >
              <span className="max-w-[140px] truncate font-medium">{c.shortName}</span>
              <button
                onClick={() => toggleCompare(c.id)}
                className="grid h-5 w-5 place-items-center rounded-full hover:bg-accent"
                aria-label={`Remove ${c.shortName}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        <span className="hidden text-xs text-muted-foreground sm:inline">{compare.length}/4</span>
        <Button variant="ghost" size="sm" className="rounded-full" onClick={clearCompare}>
          Clear
        </Button>
        <Link to="/compare">
          <Button size="sm" className="rounded-full gradient-brand border-0 text-white">
            Compare
          </Button>
        </Link>
      </div>
    </div>
  );
}
