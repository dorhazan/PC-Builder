import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ComponentRow } from "./ComponentRow";
import type { Recommendation } from "@/types/pc";
import { COMPONENT_TYPES, USE_CASE_LABELS } from "@/types/pc";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export function BuildResults({ rec }: { rec: Recommendation }) {
  const useCaseLabels = rec.useCases.map((uc) => USE_CASE_LABELS[uc].en);

  return (
    <div className="space-y-6">
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent border-orange-500/20">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Badge className="bg-orange-500 hover:bg-orange-500 text-white">
                <CheckCircle2 className="size-3 mr-1" />
                Your build
              </Badge>
              {useCaseLabels.map((label) => (
                <Badge key={label} variant="outline">
                  {label}
                </Badge>
              ))}
              <Badge variant="outline" className="capitalize">
                {rec.budgetTier} tier
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Recommended PC
            </h2>
            <p className="text-sm text-muted-foreground mt-3 max-w-2xl leading-relaxed">
              {rec.rationale}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-4" />
              <span>All parts are compatible — verified by the recommender</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              Total
            </div>
            <div className="text-3xl sm:text-4xl font-bold tabular-nums">
              ₪{rec.totalPrice.toLocaleString("en-US")}
            </div>
          </div>
        </div>
      </Card>

      <Separator />

      <div className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground">
            Parts ({COMPONENT_TYPES.length})
          </h3>
          <span className="text-xs text-muted-foreground">Hover for details</span>
        </div>
        <div className="space-y-2">
          {COMPONENT_TYPES.map((type) => (
            <ComponentRow key={type} component={rec.build[type]} />
          ))}
        </div>
      </div>
    </div>
  );
}
