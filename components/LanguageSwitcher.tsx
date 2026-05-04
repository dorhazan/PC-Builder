"use client";

import { useI18n } from "@/lib/i18n/context";
import { LANGUAGES, type Language } from "@/lib/i18n/translations";
import { Globe, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang)!;

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const pick = (l: Language) => {
    setLang(l);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe className="size-3.5" />
        <span>{current.flag}</span>
        <span className="hidden sm:inline">{current.label}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute end-0 mt-2 w-40 rounded-md border border-border bg-popover shadow-lg overflow-hidden z-20"
        >
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <li key={l.code}>
                <button
                  role="option"
                  aria-selected={active}
                  type="button"
                  onClick={() => pick(l.code)}
                  className={cn(
                    "flex items-center gap-2 w-full px-3 py-2 text-sm transition-colors text-start",
                    active ? "bg-orange-500/10 text-orange-600 dark:text-orange-400" : "hover:bg-muted",
                  )}
                >
                  <span className="text-base">{l.flag}</span>
                  <span className="flex-1 text-start">{l.label}</span>
                  {active && <Check className="size-3.5" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
