import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title = "No colleges found",
  description = "Try adjusting your search or filters to find what you're looking for.",
  onReset,
}: {
  title?: string;
  description?: string;
  onReset?: () => void;
}) {
  return (
    <div className="glass mx-auto flex max-w-md flex-col items-center rounded-3xl p-10 text-center fade-in">
      <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl gradient-brand text-white shadow-lg shadow-primary/20">
        <SearchX className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {onReset && (
        <Button onClick={onReset} className="mt-5 rounded-full gradient-brand text-white border-0">
          Clear filters
        </Button>
      )}
    </div>
  );
}
