"use client";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { Zap } from "lucide-react";

export function Header() {
  return (
    <header className="relative border-b border-cyan-500/15 backdrop-blur-xl supports-[backdrop-filter]:bg-black/30 sticky top-0 z-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <a href="/" className="group flex items-center gap-2.5">
          <div className="relative size-9 rounded-lg bg-gradient-to-br from-cyan-400 via-cyan-500 to-violet-600 grid place-items-center glow-cyan group-hover:glow-cyan-strong transition-shadow">
            <Zap className="size-5 text-black" strokeWidth={2.8} />
            <div
              aria-hidden
              className="absolute inset-0 rounded-lg ring-1 ring-cyan-300/40"
            />
          </div>
        </a>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
