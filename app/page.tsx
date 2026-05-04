import { PCBuilderApp } from "@/components/pc-builder/PCBuilderApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <header className="border-b border-border/50 backdrop-blur supports-[backdrop-filter]:bg-background/70 sticky top-0 z-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-md bg-gradient-to-br from-orange-500 to-amber-600 grid place-items-center text-white font-black">
              P
            </div>
            <span className="font-semibold tracking-tight">PartPicker AI</span>
          </div>
          <a
            href="https://github.com/dorhazan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-16">
        <section className="text-center space-y-4 mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Build the right PC{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
              for what you do
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Tell us your use case and your budget. We&apos;ll recommend a balanced,
            compatible build with current 2026 parts and explain every choice.
          </p>
        </section>

        <PCBuilderApp />

        <footer className="mt-20 text-center text-xs text-muted-foreground">
          <p>
            Built with Next.js 16, TypeScript, Tailwind, and shadcn/ui. Parts
            data is curated mid-2026; prices in ILS are approximate.
          </p>
        </footer>
      </main>
    </div>
  );
}
