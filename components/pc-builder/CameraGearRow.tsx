import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CameraGear } from "@/types/camera";
import {
  Camera,
  Aperture,
  Disc,
  TriangleRight,
  Briefcase,
  BatteryFull,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const ICONS: Record<CameraGear["type"], LucideIcon> = {
  body: Camera,
  lens: Aperture,
  memoryCard: Disc,
  tripod: TriangleRight,
  bag: Briefcase,
  battery: BatteryFull,
};

export function CameraGearRow({ gear }: { gear: CameraGear }) {
  const { t } = useI18n();
  const Icon = ICONS[gear.type];

  return (
    <Card className="p-4 hover:bg-muted/30 transition-colors">
      <div className="flex items-start gap-4">
        <div className="shrink-0 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 p-2.5">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
              {t.gearLabels[gear.type]}
            </span>
            <Badge variant="secondary" className="text-[10px]">
              {gear.brand}
            </Badge>
            {gear.mount && (
              <Badge variant="outline" className="text-[10px]">
                {gear.mount}
              </Badge>
            )}
          </div>

          <div className="font-semibold leading-tight">{gear.name}</div>

          <p className="text-xs text-muted-foreground leading-relaxed">{gear.blurb}</p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
            {Object.entries(gear.specs)
              .slice(0, 4)
              .map(([k, v]) => (
                <span key={k} className="text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground/80">{k}:</span> {v}
                </span>
              ))}
          </div>
        </div>

        <div className="shrink-0 text-end">
          <div className="text-lg font-bold tabular-nums" dir="ltr">
            ₪{gear.price.toLocaleString("en-US")}
          </div>
        </div>
      </div>
    </Card>
  );
}
