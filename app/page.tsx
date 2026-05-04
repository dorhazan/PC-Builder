import { BuilderRoot } from "@/components/pc-builder/BuilderRoot";
import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="absolute inset-0 tech-grid opacity-50 pointer-events-none" />
      <div aria-hidden className="absolute inset-0 tech-glow pointer-events-none" />
      <div className="relative">
        <Header />
        <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-16">
          <Hero />
          <BuilderRoot />
          <Footer />
        </main>
      </div>
    </div>
  );
}
