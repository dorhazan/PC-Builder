"use client";

import { useI18n } from "@/lib/i18n/context";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="text-center space-y-4 mb-12">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
        {t.heroTitle}{" "}
        <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
          {t.heroAccent}
        </span>
      </h1>
      <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
        {t.heroDescription}
      </p>
    </section>
  );
}
