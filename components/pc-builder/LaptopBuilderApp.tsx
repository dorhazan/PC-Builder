"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LaptopUseCasePicker } from "./LaptopUseCasePicker";
import { LaptopBudgetSlider } from "./LaptopBudgetSlider";
import { LaptopResults } from "./LaptopResults";
import { recommendLaptop } from "@/lib/laptopRecommender";
import { useI18n } from "@/lib/i18n/context";
import type { LaptopUseCase } from "@/types/laptop";
import { Wand2, RotateCcw, ArrowDown } from "lucide-react";

export function LaptopBuilderApp() {
  const { t } = useI18n();
  const [useCases, setUseCases] = useState<LaptopUseCase[]>([]);
  const [budget, setBudget] = useState(6000);
  const [submitted, setSubmitted] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const recommendation = useMemo(
    () => (useCases.length > 0 && submitted ? recommendLaptop(useCases, budget) : null),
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
    setBudget(6000);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      <Card className="p-6 sm:p-8 space-y-8">
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-cyan-500 text-white text-sm font-bold">
                1
              </span>
              <h2 className="text-lg sm:text-xl font-semibold">{t.laptopStep1}</h2>
            </div>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              {t.step1Hint}
            </span>
          </div>
          <LaptopUseCasePicker values={useCases} onChange={setUseCases} />
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex size-7 items-center justify-center rounded-full bg-cyan-500 text-white text-sm font-bold">
              2
            </span>
            <h2 className="text-lg sm:text-xl font-semibold">{t.laptopStep2}</h2>
          </div>
          <LaptopBudgetSlider value={budget} onChange={setBudget} />
        </section>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <Button
            size="lg"
            onClick={() => setSubmitted(true)}
            disabled={!canSubmit}
            className="bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20 disabled:shadow-none flex-1 sm:flex-initial"
          >
            <Wand2 className="size-4 me-2" />
            {submitted ? t.refindLaptop : t.findLaptop}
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
        {recommendation && <LaptopResults rec={recommendation} />}
      </div>
    </div>
  );
}
