"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CameraGearRow } from "./CameraGearRow";
import { OrderActions } from "./OrderActions";
import { cameraToText, cameraToWhatsAppText } from "@/lib/buildText";
import type { CameraRecommendation } from "@/types/camera";
import { CAMERA_GEAR_TYPES } from "@/types/camera";
import { useI18n } from "@/lib/i18n/context";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export function CameraResults({ rec }: { rec: CameraRecommendation }) {
  const { t } = useI18n();
  const labels = rec.useCases.map((uc) => t.cameraUseCases[uc].label);

  return (
    <div className="space-y-6">
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent border-orange-500/20">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Badge className="bg-orange-500 hover:bg-orange-500 text-white">
                <CheckCircle2 className="size-3 me-1" />
                {t.yourBuild}
              </Badge>
              {labels.map((l) => (
                <Badge key={l} variant="outline">{l}</Badge>
              ))}
              <Badge variant="outline">
                {t.cameraTiers[rec.tier]} {t.tier}
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.recommendedKit}
            </h2>
            <p className="text-sm text-muted-foreground mt-3 max-w-2xl leading-relaxed">
              {rec.rationale}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-4" />
              <span>{t.compatible}</span>
            </div>
          </div>
          <div className="text-end">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              {t.total}
            </div>
            <div className="text-3xl sm:text-4xl font-bold tabular-nums" dir="ltr">
              ₪{rec.totalPrice.toLocaleString("en-US")}
            </div>
          </div>
        </div>
      </Card>

      <OrderActions
        buildText={cameraToText(rec)}
        whatsappText={cameraToWhatsAppText(rec)}
      />

      <Separator />

      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-wider font-semibold text-muted-foreground">
          {t.parts} ({CAMERA_GEAR_TYPES.length})
        </h3>
        <div className="space-y-2">
          {CAMERA_GEAR_TYPES.map((type) => (
            <CameraGearRow key={type} gear={rec.kit[type]} />
          ))}
        </div>
      </div>
    </div>
  );
}
