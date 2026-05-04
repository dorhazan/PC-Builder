import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PCComponent } from "@/types/pc";
import {
  Cpu,
  CircuitBoard,
  MemoryStick,
  HardDrive,
  Plug,
  Box,
  Fan,
  Tv,
  type LucideIcon,
} from "lucide-react";
import { VendorChips } from "./VendorChips";

const ICONS: Record<PCComponent["type"], LucideIcon> = {
  cpu: Cpu,
  gpu: Tv,
  motherboard: CircuitBoard,
  ram: MemoryStick,
  storage: HardDrive,
  psu: Plug,
  case: Box,
  cooler: Fan,
};

const LABELS: Record<PCComponent["type"], string> = {
  cpu: "CPU",
  gpu: "GPU",
  motherboard: "Motherboard",
  ram: "Memory",
  storage: "Storage",
  psu: "Power Supply",
  case: "Case",
  cooler: "CPU Cooler",
};

export function ComponentRow({ component }: { component: PCComponent }) {
  const Icon = ICONS[component.type];

  return (
    <Card className="p-4 hover:bg-muted/30 transition-colors">
      <div className="flex items-start gap-4">
        <div className="shrink-0 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 p-2.5">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              {LABELS[component.type]}
            </span>
            <Badge variant="secondary" className="text-[10px]">
              {component.brand}
            </Badge>
          </div>

          <div className="font-semibold leading-tight">{component.name}</div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {component.blurb}
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
            {Object.entries(component.specs)
              .slice(0, 4)
              .map(([k, v]) => (
                <span key={k} className="text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground/80">{k}:</span>{" "}
                  {v}
                </span>
              ))}
          </div>

          <VendorChips query={`${component.brand} ${component.name}`} />
        </div>

        <div className="shrink-0 text-end">
          <div className="text-lg font-bold tabular-nums">
            ₪{component.price.toLocaleString("en-US")}
          </div>
        </div>
      </div>
    </Card>
  );
}
