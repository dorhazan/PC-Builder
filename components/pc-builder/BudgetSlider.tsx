"use client";

import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { tierFromBudget } from "@/lib/recommender";
import { BUDGET_TIER_RANGES, type BudgetTier } from "@/types/pc";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (v: number) => void;
};

const MIN = 3500;
const MAX = 25000;
const STEP = 250;

const TIER_ORDER: BudgetTier[] = ["entry", "mid", "high", "enthusiast"];

export function BudgetSlider({ value, onChange }: Props) {
  const tier = tierFromBudget(value);
  const tierRange = BUDGET_TIER_RANGES[tier];
  const tierColor: Record<BudgetTier, string> = {
    entry: "border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
    mid: "border-sky-500/40 text-sky-600 dark:text-sky-400",
    high: "border-violet-500/40 text-violet-600 dark:text-violet-400",
    enthusiast: "border-orange-500/40 text-orange-600 dark:text-orange-400",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <div>
          <div className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
            ₪{value.toLocaleString("en-US")}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Approximate Israeli market prices
          </div>
        </div>
        <Badge variant="outline" className={cn("text-xs uppercase tracking-wider", tierColor[tier])}>
          {tierRange.label} tier
        </Badge>
      </div>

      <Slider
        min={MIN}
        max={MAX}
        step={STEP}
        value={[value]}
        onValueChange={(v) => {
          const next = Array.isArray(v) ? v[0] : v;
          if (typeof next === "number") onChange(next);
        }}
        className="cursor-pointer"
      />

      <div className="grid grid-cols-4 gap-1 text-[10px] sm:text-xs">
        {TIER_ORDER.map((t) => {
          const range = BUDGET_TIER_RANGES[t];
          const active = t === tier;
          return (
            <button
              key={t}
              type="button"
              onClick={() => onChange(Math.round((range.min + range.max) / 2 / 250) * 250)}
              className={cn(
                "rounded-md px-2 py-1.5 text-center transition-colors",
                active
                  ? "bg-orange-500/10 text-orange-700 dark:text-orange-300 font-semibold"
                  : "text-muted-foreground hover:bg-muted",
              )}
            >
              <div className="capitalize font-medium">{range.label}</div>
              <div className="tabular-nums opacity-70">
                ₪{range.min.toLocaleString()}+
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
