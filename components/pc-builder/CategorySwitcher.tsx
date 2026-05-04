"use client";

import { Cpu, Camera, Laptop } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export type Category = "pc" | "laptop" | "camera";

type Props = {
  value: Category;
  onChange: (v: Category) => void;
};

export function CategorySwitcher({ value, onChange }: Props) {
  const { t } = useI18n();

  const options: { id: Category; icon: typeof Cpu; label: string }[] = [
    { id: "pc", icon: Cpu, label: t.category.pc },
    { id: "laptop", icon: Laptop, label: t.category.laptop },
    { id: "camera", icon: Camera, label: t.category.camera },
  ];

  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-md px-3 sm:px-4 py-2 text-sm font-medium transition-all",
              active
                ? "bg-cyan-500 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted",
            )}
          >
            <Icon className="size-4" />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
