import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { z } from "zod";
import { CollegeCard } from "@/components/site/CollegeCard";
import { CollegeCardSkeleton } from "@/components/site/CollegeCardSkeleton";
import { EmptyState } from "@/components/site/EmptyState";
import { FilterSidebar, initialFilters, type Filters } from "@/components/site/FilterSidebar";
import { SearchBar } from "@/components/site/SearchBar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { colleges } from "@/data/colleges";

const search = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
});

export const Route = createFileRoute("/colleges")({
  component: CollegesPage,
  validateSearch: search,
});

type Sort = "rank" | "rating" | "fees-asc" | "fees-desc";

function CollegesPage() {
  const { q: initialQ, category: initialCategory } = Route.useSearch();
  const [query, setQuery] = useState(initialQ || "");
  const [filters, setFilters] = useState<Filters>({
    ...initialFilters,
    categories: initialCategory ? [initialCategory] : [],
  });
  const [sort, setSort] = useState<Sort>("rank");
  const [visible, setVisible] = useState(9);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const cities = useMemo(() => Array.from(new Set(colleges.map((c) => c.city))).sort(), []);
  const categoriesList = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.category))).sort(),
    [],
  );

  const filtered = useMemo(() => {
    let list = colleges.filter((c) => {
      const matchesQ =
        !query ||
        (c.name + c.shortName + c.location + c.courses.join(" "))
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesCat = !filters.categories.length || filters.categories.includes(c.category);
      const matchesType = !filters.types.length || filters.types.includes(c.type);
      const matchesCity = !filters.cities.length || filters.cities.includes(c.city);
      const matchesFee = c.fees <= filters.maxFee;
      const matchesRating = c.rating >= filters.minRating;
      return matchesQ && matchesCat && matchesType && matchesCity && matchesFee && matchesRating;
    });
    list = [...list].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "fees-asc") return a.fees - b.fees;
      if (sort === "fees-desc") return b.fees - a.fees;
      return a.ranking - b.ranking;
    });
    return list;
  }, [query, filters, sort]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;
  const resetAll = () => {
    setFilters(initialFilters);
    setQuery("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span className="text-foreground">Colleges</span>
        </nav>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Explore <span className="gradient-text">Colleges</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {filtered.length} colleges matching your search
        </p>
      </div>

      {/* Search + controls */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar value={query} onChange={setQuery} className="flex-1" />
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="rounded-full gap-1.5 lg:hidden">
                <Filter className="h-4 w-4" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="overflow-y-auto p-4">
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                cities={cities}
                categories={categoriesList}
                onReset={resetAll}
              />
            </SheetContent>
          </Sheet>

          <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
            <SelectTrigger className="w-[180px] rounded-full">
              <SlidersHorizontal className="mr-1 h-4 w-4" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rank">Top ranked</SelectItem>
              <SelectItem value="rating">Highest rated</SelectItem>
              <SelectItem value="fees-asc">Fees: Low to High</SelectItem>
              <SelectItem value="fees-desc">Fees: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="hidden lg:block">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            cities={cities}
            categories={categoriesList}
            onReset={resetAll}
          />
        </div>

        <div>
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <CollegeCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState onReset={resetAll} />
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((c) => (
                  <CollegeCard key={c.id} college={c} />
                ))}
              </div>
              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <Button
                    onClick={() => setVisible((v) => v + 6)}
                    className="rounded-full gradient-brand text-white border-0 px-8"
                  >
                    Load more
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
