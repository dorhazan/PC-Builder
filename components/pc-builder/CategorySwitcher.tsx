"use client";

import { Cpu, Camera } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export type Category = "pc" | "camera";

type Props = {
  value: Category;
  onChange: (v: Category) => void;
};

export function CategorySwitcher({ value, onChange }: Props) {
  const { t } = useI18n();
  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/30 p-1">
      <button
        type="button"
        onClick={() => onChange("pc")}
        className={cn(
          "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all",
          value === "pc"
            ? "bg-orange-500 text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-muted",
        )}
      >
        <Cpu className="size-4" />
        {t.category.pc}
      </button>
      <button
        type="button"
        onClick={() => onChange("camera")}
        className={cn(
          "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all",
          value === "camera"
            ? "bg-orange-500 text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-muted",
        )}
      >
        <Camera className="size-4" />
        {t.category.camera}
      </button>
    </div>
  );
}
