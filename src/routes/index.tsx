import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Award, BookOpen, BriefcaseBusiness, Cpu, GraduationCap, Palette, Scale, Sparkles, Stethoscope, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/site/SearchBar";
import { CollegeCard } from "@/components/site/CollegeCard";
import { categories, colleges } from "@/data/colleges";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const iconMap = { Cpu, Stethoscope, BriefcaseBusiness, Scale, Palette, BookOpen };

function HomePage() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const featured = colleges.filter((c) => c.featured).slice(0, 6);
  const trending = colleges.filter((c) => c.trending).slice(0, 4);

  const submit = () => navigate({ to: "/colleges", search: { q } as never });

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              India's smartest college discovery, reimagined
            </span>
            <h1 className="mt-6 font-display text-[2.25rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Find the college that
              <span className="block pb-1 gradient-text">fits your future.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
              Explore 1,000+ colleges across India. Compare fees, placements and courses — all in one beautifully simple place.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
              className="mx-auto mt-8 flex max-w-xl flex-col items-stretch gap-2 sm:flex-row sm:items-center"
            >
              <SearchBar value={q} onChange={setQ} size="lg" className="flex-1" />
              <Button
                type="submit"
                className="h-12 rounded-full gradient-brand px-6 text-white hover:opacity-90 border-0 shadow-lg shadow-primary/20 sm:h-14"
              >
                Search
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </form>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
              <span>Popular:</span>
              {["IIT Bombay", "AIIMS Delhi", "IIM Ahmedabad", "BITS Pilani"].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setQ(t);
                    navigate({ to: "/colleges", search: { q: t } as never });
                  }}
                  className="rounded-full border bg-card/60 px-3 py-1 backdrop-blur transition-colors hover:bg-accent hover:text-foreground"
                >
                  {t}
                </button>
              ))}
            </div>

            {/* STATS */}
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: GraduationCap, label: "Colleges", value: "1,200+" },
                { icon: Users, label: "Students", value: "50K+" },
                { icon: Award, label: "Top Ranked", value: "300+" },
                { icon: TrendingUp, label: "Updated Daily", value: "Live" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <Icon className="mx-auto h-5 w-5 text-primary" />
                  <p className="mt-2 text-xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Browse by category</h2>
            <p className="mt-1 text-sm text-muted-foreground">Pick a stream that excites you</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => {
            const Icon = iconMap[c.icon as keyof typeof iconMap];
            return (
              <Link
                key={c.id}
                to="/colleges"
                search={{ category: c.id } as never}
                className="card-hover group glass relative overflow-hidden rounded-2xl p-5 text-center"
              >
                <div
                  className={`mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${c.color} text-white shadow-lg`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold">{c.label}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {colleges.filter((x) => x.category === c.id).length}+ colleges
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Featured colleges</h2>
            <p className="mt-1 text-sm text-muted-foreground">Hand-picked institutes loved by students</p>
          </div>
          <Link to="/colleges" className="hidden text-sm font-medium text-primary hover:underline sm:inline-flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => (
            <CollegeCard key={c.id} college={c} />
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-rose-500" /> Trending now
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">What students are exploring this week</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((c) => (
            <CollegeCard key={c.id} college={c} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-brand p-8 text-white sm:p-14">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid items-center gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-display text-3xl font-bold sm:text-4xl">Not sure where to start?</h3>
              <p className="mt-3 max-w-md text-white/85">
                Compare your shortlisted colleges side-by-side. Look at fees, placements, ratings and more — make a confident decision.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link to="/compare">
                <Button size="lg" className="rounded-full bg-white text-primary hover:bg-white/90">
                  Open Compare
                </Button>
              </Link>
              <Link to="/colleges">
                <Button size="lg" variant="outline" className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20">
                  Explore Colleges
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
