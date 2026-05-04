import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ComponentRow } from "./ComponentRow";
import type { Recommendation } from "@/types/pc";
import { COMPONENT_TYPES, USE_CASE_LABELS } from "@/types/pc";

export function BuildResults({ rec }: { rec: Recommendation }) {
  const useCaseLabel = USE_CASE_LABELS[rec.useCase].en;

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-amber-500/5 border-orange-500/20">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-orange-500 hover:bg-orange-500 text-white">
                Your Build
              </Badge>
              <Badge variant="outline">{useCaseLabel}</Badge>
              <Badge variant="outline">{rec.budgetTier} tier</Badge>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              Recommended PC
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">
              {rec.rationale}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              Total
            </div>
            <div className="text-3xl font-bold tabular-nums">
              ₪{rec.totalPrice.toLocaleString("en-US")}
            </div>
          </div>
        </div>
      </Card>

      <Separator />

      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground">
          Parts
        </h3>
        <div className="space-y-2">
          {COMPONENT_TYPES.map((type) => (
            <ComponentRow key={type} component={rec.build[type]} />
          ))}
        </div>
      </div>
    </div>
  );
}
