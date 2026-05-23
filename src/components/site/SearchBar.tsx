import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchBar({
  value,
  onChange,
  placeholder = "Search colleges, courses, locations...",
  className,
  size = "md",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={cn(
        "group relative flex items-center rounded-full border bg-card/80 shadow-sm transition-all focus-within:border-primary/60 focus-within:shadow-lg focus-within:shadow-primary/10",
        size === "lg" ? "h-14 pl-5 pr-2" : "h-11 pl-4 pr-2",
        className,
      )}
    >
      <Search className={cn("text-muted-foreground", size === "lg" ? "h-5 w-5" : "h-4 w-4")} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "flex-1 bg-transparent px-3 text-foreground placeholder:text-muted-foreground focus:outline-none",
          size === "lg" ? "text-base" : "text-sm",
        )}
      />
    </div>
  );
}
