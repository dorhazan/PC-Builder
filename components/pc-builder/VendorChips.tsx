"use client";

import { vendorsByRegion } from "@/lib/data/vendors";
import { useI18n } from "@/lib/i18n/context";
import { ExternalLink } from "lucide-react";

type Props = { query: string };

export function VendorChips({ query }: Props) {
  const { t } = useI18n();
  const il = vendorsByRegion("il");
  const ww = vendorsByRegion("worldwide");

  return (
    <div className="space-y-2 pt-2 border-t border-border/50">
      <div className="flex items-baseline gap-2 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
        {t.whereToBuy}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <span className="text-[10px] text-muted-foreground/80 me-1 self-center">
          {t.israel}:
        </span>
        {il.map((v) => (
          <a
            key={v.id}
            href={v.searchUrl(query)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] hover:bg-orange-500/10 hover:border-orange-500/50 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
          >
            {v.name}
            <ExternalLink className="size-2.5" />
          </a>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <span className="text-[10px] text-muted-foreground/80 me-1 self-center">
          {t.worldwide}:
        </span>
        {ww.map((v) => (
          <a
            key={v.id}
            href={v.searchUrl(query)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] hover:bg-sky-500/10 hover:border-sky-500/50 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
          >
            {v.name}
            {v.shipsToIL && (
              <span className="text-[9px] text-emerald-600 dark:text-emerald-400">
                · {t.shipsToIL}
              </span>
            )}
            <ExternalLink className="size-2.5" />
          </a>
        ))}
      </div>
    </div>
  );
}
