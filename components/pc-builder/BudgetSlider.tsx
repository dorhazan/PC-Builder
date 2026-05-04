"use client";

import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { tierFromBudget } from "@/lib/recommender";
import { BUDGET_TIER_RANGES } from "@/types/pc";

type Props = {
  value: number;
  onChange: (v: number) => void;
};

const MIN = 3500;
const MAX = 25000;
const STEP = 250;

export function BudgetSlider({ value, onChange }: Props) {
  const tier = tierFromBudget(value);
  const tierRange = BUDGET_TIER_RANGES[tier];

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <div>
          <div className="text-3xl font-bold tabular-nums tracking-tight">
            ₪{value.toLocaleString("en-US")}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Drag the slider to adjust
          </div>
        </div>
        <Badge
          variant="outline"
          className="border-orange-500/40 text-orange-600 dark:text-orange-400"
        >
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

      <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
        <span>₪{MIN.toLocaleString()}</span>
        <span>₪{MAX.toLocaleString()}</span>
      </div>
    </div>
  );
}
