import { GraduationCap, Github, Instagram, Twitter } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-gradient-to-b from-transparent to-accent/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white shadow-lg shadow-primary/20">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold">
                Edu<span className="gradient-text">Verse</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Discover your perfect college from thousands of institutes across India. Compare, explore, and
              decide with confidence.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border bg-card transition-colors hover:bg-accent"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/colleges" className="hover:text-foreground">All Colleges</Link></li>
              <li><Link to="/compare" className="hover:text-foreground">Compare</Link></li>
              <li><a href="#" className="hover:text-foreground">Scholarships</a></li>
              <li><a href="#" className="hover:text-foreground">Entrance Exams</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">About</a></li>
              <li><a href="#" className="hover:text-foreground">Careers</a></li>
              <li><a href="#" className="hover:text-foreground">Contact</a></li>
              <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} EduVerse. Crafted for India's brightest students.</p>
          <p>Made with ♥ — Dummy data for demo purposes.</p>
        </div>
      </div>
    </footer>
  );
}
