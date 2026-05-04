"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CameraUseCasePicker } from "./CameraUseCasePicker";
import { CameraBudgetSlider } from "./CameraBudgetSlider";
import { CameraResults } from "./CameraResults";
import { recommendCamera } from "@/lib/cameraRecommender";
import { useI18n } from "@/lib/i18n/context";
import type { CameraUseCase } from "@/types/camera";
import { Wand2, RotateCcw, ArrowDown } from "lucide-react";

export function CameraBuilderApp() {
  const { t } = useI18n();
  const [useCases, setUseCases] = useState<CameraUseCase[]>([]);
  const [budget, setBudget] = useState(8000);
  const [submitted, setSubmitted] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const recommendation = useMemo(
    () => (useCases.length > 0 && submitted ? recommendCamera(useCases, budget) : null),
    [useCases, budget, submitted],
  );

  const canSubmit = useCases.length > 0;

  useEffect(() => {
    if (recommendation && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [recommendation]);

  const reset = () => {
    setUseCases([]);
    setBudget(8000);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      <Card className="p-6 sm:p-8 space-y-8">
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-orange-500 text-white text-sm font-bold">
                1
              </span>
              <h2 className="text-lg sm:text-xl font-semibold">{t.cameraStep1}</h2>
            </div>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              {t.step1Hint}
            </span>
          </div>
          <CameraUseCasePicker values={useCases} onChange={setUseCases} />
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex size-7 items-center justify-center rounded-full bg-orange-500 text-white text-sm font-bold">
              2
            </span>
            <h2 className="text-lg sm:text-xl font-semibold">{t.cameraStep2}</h2>
          </div>
          <CameraBudgetSlider value={budget} onChange={setBudget} />
        </section>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <Button
            size="lg"
            onClick={() => setSubmitted(true)}
            disabled={!canSubmit}
            className="bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20 disabled:shadow-none flex-1 sm:flex-initial"
          >
            <Wand2 className="size-4 me-2" />
            {submitted ? t.rebuildKit : t.buildKit}
            {!submitted && canSubmit && <ArrowDown className="size-4 ms-2 animate-bounce" />}
          </Button>

          {submitted && (
            <Button variant="outline" size="lg" onClick={reset}>
              <RotateCcw className="size-4 me-2" />
              {t.startOver}
            </Button>
          )}

          {!canSubmit && (
            <span className="text-xs text-muted-foreground self-center">
              {t.pickAtLeast}
            </span>
          )}
        </div>
      </Card>

      <div ref={resultsRef}>
        {recommendation && <CameraResults rec={recommendation} />}
      </div>
    </div>
  );
}
