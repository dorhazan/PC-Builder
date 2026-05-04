import { PCBuilderApp } from "@/components/pc-builder/PCBuilderApp";
import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <Header />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-16">
        <Hero />
        <PCBuilderApp />
        <Footer />
      </main>
    </div>
  );
}
