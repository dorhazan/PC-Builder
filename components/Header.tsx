"use client";

import { useI18n } from "@/lib/i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useI18n();

  return (
    <header className="border-b border-border/50 backdrop-blur supports-[backdrop-filter]:bg-background/70 sticky top-0 z-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-md bg-gradient-to-br from-orange-500 to-amber-600 grid place-items-center text-white font-black">
            P
          </div>
          <span className="font-semibold tracking-tight">{t.appName}</span>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="https://github.com/dorhazan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors hidden sm:inline"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
