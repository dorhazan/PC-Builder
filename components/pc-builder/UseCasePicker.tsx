"use client";

import { Card } from "@/components/ui/card";
import { USE_CASE_LABELS, type UseCase } from "@/types/pc";
import {
  Gamepad2,
  Film,
  Video,
  Boxes,
  Briefcase,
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
  value: UseCase | null;
  onChange: (v: UseCase) => void;
};

export function UseCasePicker({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {ORDER.map((uc) => {
        const Icon = ICONS[uc];
        const label = USE_CASE_LABELS[uc];
        const active = value === uc;
        return (
          <button
            key={uc}
            type="button"
            onClick={() => onChange(uc)}
            className={cn(
              "group relative text-left transition-all",
              active ? "scale-[1.02]" : "hover:scale-[1.01]",
            )}
          >
            <Card
              className={cn(
                "h-full p-4 border-2 transition-colors",
                active
                  ? "border-orange-500 bg-orange-500/5"
                  : "border-border hover:border-orange-500/50",
              )}
            >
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
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm">{label.en}</div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {label.description}
                  </div>
                </div>
              </div>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
