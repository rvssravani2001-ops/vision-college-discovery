import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Scale, Star } from "lucide-react";
import type { College } from "@/data/colleges";
import { formatINR } from "@/data/colleges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export function CollegeCard({ college }: { college: College }) {
  const { isFavorite, toggle, compare, toggleCompare } = useFavorites();
  const fav = isFavorite(college.id);
  const inCompare = compare.includes(college.id);

  return (
    <article className="card-hover group glass relative overflow-hidden rounded-3xl">
      <Link to="/colleges/$id" params={{ id: college.id }} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={college.image}
            alt={college.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge className="rounded-full bg-white/90 text-foreground border-0 backdrop-blur">
              {college.category}
            </Badge>
            {college.trending && (
              <Badge className="rounded-full border-0 bg-gradient-to-r from-rose-500 to-orange-500 text-white">
                Trending
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
            <div className="flex items-center gap-1 text-xs">
              <MapPin className="h-3.5 w-3.5" />
              <span>{college.location}</span>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-xs backdrop-blur">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              <span className="font-semibold">{college.rating}</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex flex-col gap-3 p-5">
        <Link to="/colleges/$id" params={{ id: college.id }}>
          <h3 className="line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
            {college.name}
          </h3>
        </Link>


        <div className="flex flex-wrap gap-1.5">
          {college.courses.slice(0, 3).map((c) => (
            <span
              key={c}
              className="rounded-full bg-accent/60 px-2.5 py-0.5 text-[11px] font-medium text-accent-foreground"
            >
              {c}
            </span>
          ))}
          {college.courses.length > 3 && (
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
              +{college.courses.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-1">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Annual fees</p>
            <p className="text-sm font-bold gradient-text">{formatINR(college.fees)}</p>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label="Save"
              onClick={(e) => {
                e.preventDefault();
                toggle(college.id);
              }}
            >
              <Heart className={cn("h-4 w-4 transition-colors", fav && "fill-rose-500 text-rose-500")} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn("rounded-full", inCompare && "bg-primary/10 text-primary")}
              aria-label="Compare"
              onClick={(e) => {
                e.preventDefault();
                toggleCompare(college.id);
              }}
            >
              <Scale className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
