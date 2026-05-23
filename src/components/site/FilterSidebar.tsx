import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/data/colleges";
import { SlidersHorizontal, X } from "lucide-react";

export type Filters = {
  categories: string[];
  types: string[];
  cities: string[];
  maxFee: number;
  minRating: number;
};

export const initialFilters: Filters = {
  categories: [],
  types: [],
  cities: [],
  maxFee: 3000000,
  minRating: 0,
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3 py-5 first:pt-0 [&:not(:last-child)]:border-b">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h4>
      {children}
    </div>
  );
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-accent/50 transition-colors">
      <Checkbox checked={checked} onCheckedChange={(v) => onChange(Boolean(v))} />
      <span className="text-sm">{label}</span>
    </label>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  cities,
  categories,
  onClose,
  onReset,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  cities: string[];
  categories: string[];
  onClose?: () => void;
  onReset: () => void;
}) {
  const toggle = (key: "categories" | "types" | "cities", value: string) => {
    const has = filters[key].includes(value);
    onChange({
      ...filters,
      [key]: has ? filters[key].filter((v) => v !== value) : [...filters[key], value],
    });
  };

  return (
    <aside className="glass sticky top-20 h-fit rounded-3xl p-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          <h3 className="font-semibold">Filters</h3>
        </div>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={onReset} className="h-7 rounded-full text-xs">
            Reset
          </Button>
          {onClose && (
            <Button size="icon" variant="ghost" onClick={onClose} className="h-7 w-7 rounded-full lg:hidden">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <Section title="Category">
        {categories.map((c) => (
          <CheckboxRow
            key={c}
            label={c}
            checked={filters.categories.includes(c)}
            onChange={() => toggle("categories", c)}
          />
        ))}
      </Section>

      <Section title="Type">
        {(["Government", "Private", "Deemed"] as const).map((t) => (
          <CheckboxRow
            key={t}
            label={t}
            checked={filters.types.includes(t)}
            onChange={() => toggle("types", t)}
          />
        ))}
      </Section>

      <Section title="City">
        <div className="max-h-40 space-y-0.5 overflow-y-auto pr-1">
          {cities.map((c) => (
            <CheckboxRow
              key={c}
              label={c}
              checked={filters.cities.includes(c)}
              onChange={() => toggle("cities", c)}
            />
          ))}
        </div>
      </Section>

      <Section title={`Max fee · ${formatINR(filters.maxFee)}`}>
        <Slider
          value={[filters.maxFee]}
          min={50000}
          max={3000000}
          step={50000}
          onValueChange={([v]) => onChange({ ...filters, maxFee: v })}
        />
      </Section>

      <Section title={`Min rating · ${filters.minRating.toFixed(1)}★`}>
        <Slider
          value={[filters.minRating]}
          min={0}
          max={5}
          step={0.5}
          onValueChange={([v]) => onChange({ ...filters, minRating: v })}
        />
      </Section>
    </aside>
  );
}
