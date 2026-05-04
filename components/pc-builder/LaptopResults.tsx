"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { OrderActions } from "./OrderActions";
import { laptopToText, laptopToWhatsAppText } from "@/lib/buildText";
import type { LaptopRecommendation } from "@/types/laptop";
import { useI18n } from "@/lib/i18n/context";
import { CheckCircle2, Cpu, Tv, MemoryStick, HardDrive, Battery, Weight, Apple, Laptop2 } from "lucide-react";

export function LaptopResults({ rec }: { rec: LaptopRecommendation }) {
  const { t } = useI18n();
  const labels = rec.useCases.map((uc) => t.laptopUseCases[uc].label);
  const l = rec.laptop;

  const specRows: { icon: React.ElementType; label: string; value: string }[] = [
    { icon: Cpu, label: "CPU", value: l.specs.cpu },
    { icon: Tv, label: "GPU", value: l.specs.gpu },
    { icon: MemoryStick, label: "RAM", value: l.specs.ram },
    { icon: HardDrive, label: "Storage", value: l.specs.storage },
    { icon: Tv, label: "Display", value: l.specs.screen },
    { icon: Battery, label: "Battery", value: l.specs.battery },
    { icon: Weight, label: "Weight", value: l.specs.weight },
  ];

  return (
    <div className="space-y-6">
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-cyan-500/10 via-violet-500/5 to-transparent border-cyan-500/20">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Badge className="bg-cyan-500 hover:bg-cyan-500 text-white">
                <CheckCircle2 className="size-3 me-1" />
                {t.recommendedLaptop}
              </Badge>
              {labels.map((l) => (
                <Badge key={l} variant="outline">{l}</Badge>
              ))}
              <Badge variant="outline">
                {t.laptopTiers[rec.tier]} {t.tier}
              </Badge>
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-600 dark:text-emerald-400">
                {t.matchScore}: {rec.matchScore}/100
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {l.brand} {l.name}
            </h2>
            <p className="text-sm text-muted-foreground mt-3 max-w-2xl leading-relaxed">
              {rec.rationale}
            </p>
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

      <Card className="p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          {l.os === "macOS" ? <Apple className="size-5 text-cyan-500" /> : <Laptop2 className="size-5 text-cyan-500" />}
          <h3 className="text-base sm:text-lg font-semibold">{l.brand} {l.name}</h3>
          <Badge variant="secondary" className="ms-auto">{l.os}</Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-5">{l.blurb}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {specRows.map((row, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-muted/30">
              <row.icon className="size-4 text-cyan-500 mt-0.5 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {row.label}
                </div>
                <div className="text-sm font-medium">{row.value}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <OrderActions
        buildText={laptopToText(rec)}
        whatsappText={laptopToWhatsAppText(rec)}
      />

      <Separator />
    </div>
  );
}
