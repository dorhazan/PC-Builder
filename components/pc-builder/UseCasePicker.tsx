"use client";

import { Card } from "@/components/ui/card";
import { USE_CASE_LABELS, type UseCase } from "@/types/pc";
import {
  Gamepad2,
  Film,
  Video,
  Boxes,
  Briefcase,
  Check,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<UseCase, LucideIcon> = {
  "gaming-1080p": Gamepad2,
  "gaming-1440p": Gamepad2,
  "gaming-4k": Gamepad2,
  "video-editing": Film,
  streaming: Video,
  "3d-rendering": Boxes,
  office: Briefcase,
};

const ORDER: UseCase[] = [
  "gaming-1080p",
  "gaming-1440p",
  "gaming-4k",
  "video-editing",
  "streaming",
  "3d-rendering",
  "office",
];

type Props = {
  values: UseCase[];
  onChange: (v: UseCase[]) => void;
};

export function UseCasePicker({ values, onChange }: Props) {
  const toggle = (uc: UseCase) => {
    if (values.includes(uc)) {
      onChange(values.filter((v) => v !== uc));
    } else {
      onChange([...values, uc]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {ORDER.map((uc) => {
          const Icon = ICONS[uc];
          const label = USE_CASE_LABELS[uc];
          const active = values.includes(uc);
          return (
            <button
              key={uc}
              type="button"
              onClick={() => toggle(uc)}
              aria-pressed={active}
              className={cn(
                "group relative text-left transition-all rounded-xl",
                active ? "scale-[1.02]" : "hover:scale-[1.01]",
              )}
            >
              <Card
                className={cn(
                  "relative h-full p-4 border-2 transition-all overflow-hidden",
                  active
                    ? "border-orange-500 bg-orange-500/5 shadow-md shadow-orange-500/10"
                    : "border-border hover:border-orange-500/50",
                )}
              >
                {active && (
                  <span className="absolute top-2 right-2 grid place-items-center size-5 rounded-full bg-orange-500 text-white">
                    <Check className="size-3" />
                  </span>
                )}
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "shrink-0 rounded-lg p-2 transition-colors",
                      active
                        ? "bg-orange-500 text-white"
                        : "bg-muted text-muted-foreground group-hover:bg-orange-500/10 group-hover:text-orange-500",
                    )}
                  >
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1 pr-4">
                    <div className="font-semibold text-sm leading-tight">{label.en}</div>
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-snug">
                      {label.description}
                    </div>
                  </div>
                </div>
              </Card>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 text-xs">
        <div className="text-muted-foreground">
          {values.length === 0 && "Pick at least one. You can pick multiple."}
          {values.length === 1 && "1 use case selected. You can add more."}
          {values.length > 1 && (
            <span>
              <span className="font-semibold text-foreground">{values.length}</span> use
              cases selected — build will handle all of them
            </span>
          )}
        </div>
        {values.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-muted-foreground hover:text-foreground transition-colors underline-offset-2 hover:underline"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
