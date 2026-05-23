import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Award, Building2, Calendar, ChevronRight, GraduationCap, Heart, Mail, MapPin, Phone, Scale, Star, TrendingUp, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { colleges, formatINR, type College } from "@/data/colleges";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/colleges/$id")({
  component: CollegeDetail,
  loader: ({ params }): { college: College } => {
    const college = colleges.find((c) => c.id === params.id);
    if (!college) throw notFound();
    return { college };
  },
});

function StatCard({ icon: Icon, label, value, tone = "primary" }: {
  icon: React.ElementType;
  label: string;
  value: string;
  tone?: "primary" | "rose" | "emerald" | "amber";
}) {
  const tones = {
    primary: "from-violet-500 to-indigo-500",
    rose: "from-rose-500 to-pink-500",
    emerald: "from-emerald-500 to-teal-500",
    amber: "from-amber-500 to-orange-500",
  };
  return (
    <div className="glass rounded-2xl p-4">
      <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${tones[tone]} text-white shadow`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  );
}

function CollegeDetail() {
  const { college } = Route.useLoaderData() as { college: College };
  const { isFavorite, toggle, compare, toggleCompare } = useFavorites();
  const fav = isFavorite(college.id);
  const inCompare = compare.includes(college.id);

  return (
    <div>
      {/* Banner */}
      <div className="relative h-[44vh] min-h-[320px] w-full overflow-hidden">
        <img src={college.banner} alt={college.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-white/90">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/colleges" className="hover:underline">Colleges</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="opacity-80">{college.shortName}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-0 bg-white/90 text-foreground backdrop-blur">{college.category}</Badge>
            <Badge className="border-0 bg-white/15 text-white backdrop-blur">{college.type}</Badge>
            <Badge className="border-0 gradient-brand text-white">NIRF #{college.ranking}</Badge>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white drop-shadow-lg sm:text-5xl">
            {college.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/90">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {college.location}</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-amber-300 text-amber-300" /> {college.rating} <span className="opacity-70">({college.reviews})</span></span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Est. {college.established}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Action bar */}
        <div className="glass-strong relative flex flex-wrap items-center justify-between gap-3 rounded-3xl p-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-white shadow">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Annual fees from</p>
              <p className="font-display text-xl font-bold gradient-text">{formatINR(college.fees)}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className={cn("rounded-full gap-1.5", fav && "border-rose-300 text-rose-600")}
              onClick={() => toggle(college.id)}
            >
              <Heart className={cn("h-4 w-4", fav && "fill-rose-500 text-rose-500")} />
              {fav ? "Saved" : "Save"}
            </Button>
            <Button
              variant="outline"
              className={cn("rounded-full gap-1.5", inCompare && "border-primary/40 text-primary")}
              onClick={() => toggleCompare(college.id)}
            >
              <Scale className="h-4 w-4" />
              {inCompare ? "Added to compare" : "Add to compare"}
            </Button>
            <Button className="rounded-full gradient-brand text-white border-0">Apply now</Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard icon={Trophy} label="NIRF Rank" value={`#${college.ranking}`} tone="amber" />
          <StatCard icon={TrendingUp} label="Avg Package" value={`${college.placements.averagePackage} LPA`} tone="emerald" />
          <StatCard icon={Award} label="Highest Package" value={`${college.placements.highestPackage} LPA`} tone="rose" />
          <StatCard icon={Building2} label="Placement Rate" value={`${college.placements.placementRate}%`} />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="mt-8">
          <TabsList className="glass mb-6 h-auto flex-wrap rounded-full p-1">
            {["overview", "courses", "fees", "placements", "admission", "contact"].map((t) => (
              <TabsTrigger key={t} value={t} className="rounded-full capitalize data-[state=active]:gradient-brand data-[state=active]:text-white">
                {t}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="overview" className="glass rounded-3xl p-6 fade-in">
            <h2 className="font-display text-xl font-semibold">About {college.shortName}</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">{college.overview}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border p-4">
                <p className="text-xs text-muted-foreground">Established</p>
                <p className="mt-1 font-semibold">{college.established}</p>
              </div>
              <div className="rounded-2xl border p-4">
                <p className="text-xs text-muted-foreground">Institute type</p>
                <p className="mt-1 font-semibold">{college.type}</p>
              </div>
              <div className="rounded-2xl border p-4">
                <p className="text-xs text-muted-foreground">Category</p>
                <p className="mt-1 font-semibold">{college.category}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="glass rounded-3xl p-6 fade-in">
            <h2 className="font-display text-xl font-semibold">Courses offered</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {college.courses.map((c) => (
                <div key={c} className="card-hover rounded-2xl border bg-card p-4">
                  <div className="mb-2 grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <p className="font-semibold">{c}</p>
                  <p className="text-xs text-muted-foreground">Full-time programme</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="fees" className="glass rounded-3xl p-6 fade-in">
            <h2 className="font-display text-xl font-semibold">Fee structure</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border">
              <table className="w-full text-sm">
                <thead className="bg-accent/40">
                  <tr className="text-left">
                    <th className="p-4 font-semibold">Course</th>
                    <th className="p-4 font-semibold">Duration</th>
                    <th className="p-4 font-semibold text-right">Annual Fees</th>
                  </tr>
                </thead>
                <tbody>
                  {college.feeStructure.map((f) => (
                    <tr key={f.course} className="border-t">
                      <td className="p-4 font-medium">{f.course}</td>
                      <td className="p-4 text-muted-foreground">{f.duration}</td>
                      <td className="p-4 text-right font-semibold gradient-text">{formatINR(f.fee)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="placements" className="glass rounded-3xl p-6 fade-in">
            <h2 className="font-display text-xl font-semibold">Placement highlights</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border p-5">
                <p className="text-xs text-muted-foreground">Average package</p>
                <p className="mt-1 text-2xl font-bold gradient-text">{college.placements.averagePackage} LPA</p>
              </div>
              <div className="rounded-2xl border p-5">
                <p className="text-xs text-muted-foreground">Highest package</p>
                <p className="mt-1 text-2xl font-bold gradient-text">{college.placements.highestPackage} LPA</p>
              </div>
              <div className="rounded-2xl border p-5">
                <p className="text-xs text-muted-foreground">Placement rate</p>
                <p className="mt-1 text-2xl font-bold gradient-text">{college.placements.placementRate}%</p>
              </div>
            </div>
            <h3 className="mt-6 font-semibold">Top recruiters</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {college.placements.topRecruiters.map((r) => (
                <span key={r} className="rounded-full border bg-card px-3 py-1.5 text-sm">{r}</span>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="admission" className="glass rounded-3xl p-6 fade-in">
            <h2 className="font-display text-xl font-semibold">Admission process</h2>
            <p className="mt-3 text-muted-foreground">{college.admission.process}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Entrance exams</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {college.admission.exams.map((e) => (
                    <span key={e} className="rounded-full gradient-brand px-3 py-1 text-xs font-semibold text-white">{e}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Application deadline</p>
                <p className="mt-2 font-semibold">{college.admission.deadline}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="glass rounded-3xl p-6 fade-in">
            <h2 className="font-display text-xl font-semibold">Get in touch</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a href={`tel:${college.contact.phone}`} className="flex items-center gap-3 rounded-2xl border p-4 hover:bg-accent/40 transition-colors">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="font-medium">{college.contact.phone}</p>
                </div>
              </a>
              <a href={`mailto:${college.contact.email}`} className="flex items-center gap-3 rounded-2xl border p-4 hover:bg-accent/40 transition-colors">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="font-medium">{college.contact.email}</p>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border p-4 sm:col-span-2">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p className="font-medium">{college.contact.address}</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
