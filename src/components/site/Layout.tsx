import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CompareBar } from "./CompareBar";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[55vh] mesh-hero opacity-60" />
      <Navbar />
      <main className="fade-in">{children}</main>
      <Footer />
      <CompareBar />
    </div>
  );
}

