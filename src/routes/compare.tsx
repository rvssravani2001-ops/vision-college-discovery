import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Plus, Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { colleges, formatINR, type College } from "@/data/colleges";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/compare")({
  component: ComparePage,
});

type Row = {
  label: string;
  get: (c: College) => string | number;
  highlight?: "max" | "min";
  format?: (n: number) => string;
};

const rows: Row[] = [
  { label: "NIRF Rank", get: (c) => c.ranking, highlight: "min", format: (n) => `#${n}` },
  { label: "Rating", get: (c) => c.rating, highlight: "max", format: (n) => `${n} ★` },
  { label: "Annual Fees", get: (c) => c.fees, highlight: "min", format: formatINR },
  { label: "Avg Package", get: (c) => c.placements.averagePackage, highlight: "max", format: (n) => `${n} LPA` },
  { label: "Highest Package", get: (c) => c.placements.highestPackage, highlight: "max", format: (n) => `${n} LPA` },
  { label: "Placement Rate", get: (c) => c.placements.placementRate, highlight: "max", format: (n) => `${n}%` },
  { label: "Type", get: (c) => c.type },
  { label: "Established", get: (c) => c.established },
  { label: "Location", get: (c) => c.location },
];

function ComparePage() {
  const { compare, toggleCompare, clearCompare } = useFavorites();
  const selected = compare
    .map((id) => colleges.find((c) => c.id === id))
    .filter(Boolean) as College[];

  const available = colleges.filter((c) => !compare.includes(c.id));
  const canAdd = selected.length < 4;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span className="text-foreground">Compare</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Compare <span className="gradient-text">Colleges</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick up to 4 colleges and weigh them side-by-side.
          </p>
        </div>
        <div className="flex gap-2">
          {canAdd && available.length > 0 && (
            <Select onValueChange={(id) => toggleCompare(id)}>
              <SelectTrigger className="w-[220px] rounded-full">
                <Plus className="mr-1 h-4 w-4" />
                <SelectValue placeholder="Add a college" />
              </SelectTrigger>
              <SelectContent>
                {available.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.shortName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {selected.length > 0 && (
            <Button variant="outline" className="rounded-full" onClick={clearCompare}>
              Clear all
            </Button>
          )}
        </div>
      </div>

      {selected.length === 0 ? (
        <div className="glass mt-10 rounded-3xl p-12 text-center fade-in">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl gradient-brand text-white shadow-lg shadow-primary/20">
            <Scale className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-semibold">Your compare list is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Head over to the listing page and tap the <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent align-middle"><Scale className="h-3 w-3" /></span> icon on any college to start comparing.
          </p>
          <Link to="/colleges">
            <Button className="mt-5 rounded-full gradient-brand text-white border-0">Browse colleges</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <div
            className="grid min-w-[700px] gap-4"
            style={{ gridTemplateColumns: `200px repeat(${selected.length}, minmax(200px, 1fr))` }}
          >
            {/* Header row */}
            <div />
            {selected.map((c) => (
              <div key={c.id} className="glass relative overflow-hidden rounded-3xl">
                <button
                  onClick={() => toggleCompare(c.id)}
                  className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-foreground shadow hover:bg-white"
                  aria-label="Remove"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="relative h-32">
                  <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-4">
                  <Link to="/colleges/$id" params={{ id: c.id }}>
                    <h3 className="line-clamp-2 text-sm font-semibold hover:text-primary">{c.name}</h3>
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">{c.location}</p>
                </div>
              </div>
            ))}

            {/* Data rows */}
            {rows.map((row) => {
              const values = selected.map((c) => row.get(c));
              const numeric = values.every((v) => typeof v === "number");
              const winner =
                numeric && row.highlight && selected.length > 1
                  ? (row.highlight === "max"
                      ? Math.max(...(values as number[]))
                      : Math.min(...(values as number[])))
                  : null;

              return (
                <div key={row.label} className="contents">
                  <div className="flex items-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {row.label}
                  </div>
                  {selected.map((c, i) => {
                    const raw = values[i];
                    const isWinner = winner !== null && raw === winner;
                    const display = typeof raw === "number" && row.format ? row.format(raw) : String(raw);
                    return (
                      <div
                        key={c.id}
                        className={cn(
                          "rounded-2xl border bg-card p-4 text-sm transition-colors",
                          isWinner && "border-emerald-500/40 bg-emerald-500/5",
                        )}
                      >
                        <div className="flex items-center gap-2 font-semibold">
                          {isWinner && <Check className="h-4 w-4 text-emerald-500" />}
                          <span className={cn(isWinner && "gradient-text")}>{display}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* Courses row */}
            <div className="flex items-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Courses
            </div>
            {selected.map((c) => (
              <div key={c.id} className="rounded-2xl border bg-card p-4">
                <div className="flex flex-wrap gap-1.5">
                  {c.courses.map((co) => (
                    <span key={co} className="rounded-full bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium">
                      {co}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
