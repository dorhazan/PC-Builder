"use client";

import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { tierFromCameraBudget } from "@/lib/cameraRecommender";
import { CAMERA_TIER_RANGES, type CameraTier } from "@/types/camera";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (v: number) => void;
};

const MIN = 3000;
const MAX = 50000;
const STEP = 500;

const TIER_ORDER: CameraTier[] = ["entry", "mid", "high", "pro"];

export function CameraBudgetSlider({ value, onChange }: Props) {
  const { t } = useI18n();
  const tier = tierFromCameraBudget(value);
  const tierColor: Record<CameraTier, string> = {
    entry: "border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
    mid: "border-sky-500/40 text-sky-600 dark:text-sky-400",
    high: "border-violet-500/40 text-violet-600 dark:text-violet-400",
    pro: "border-orange-500/40 text-orange-600 dark:text-orange-400",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <div>
          <div className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
            <span dir="ltr" className="inline-block">₪{value.toLocaleString("en-US")}</span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">{t.approxPrices}</div>
        </div>
        <Badge variant="outline" className={cn("text-xs uppercase tracking-wider", tierColor[tier])}>
          {t.cameraTiers[tier]} {t.tier}
        </Badge>
      </div>

      <div dir="ltr">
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
      </div>

      <div className="grid grid-cols-4 gap-1 text-[10px] sm:text-xs">
        {TIER_ORDER.map((tk) => {
          const range = CAMERA_TIER_RANGES[tk];
          const active = tk === tier;
          return (
            <button
              key={tk}
              type="button"
              onClick={() => onChange(Math.round((range.min + range.max) / 2 / 500) * 500)}
              className={cn(
                "rounded-md px-2 py-1.5 text-center transition-colors",
                active
                  ? "bg-orange-500/10 text-orange-700 dark:text-orange-300 font-semibold"
                  : "text-muted-foreground hover:bg-muted",
              )}
            >
              <div className="font-medium">{t.cameraTiers[tk]}</div>
              <div className="tabular-nums opacity-70" dir="ltr">
                ₪{range.min.toLocaleString()}+
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
