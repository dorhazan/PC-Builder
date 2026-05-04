"use client";

import { useI18n } from "@/lib/i18n/context";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="text-center space-y-5 mb-14 relative">
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-2">
        <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {t.appName}
      </div>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
        <span className="text-white">{t.heroTitle}</span>{" "}
        <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-500 bg-clip-text text-transparent text-glow-cyan">
          {t.heroAccent}
        </span>
      </h1>
      <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
        {t.heroDescription}
      </p>
    </section>
  );
}
