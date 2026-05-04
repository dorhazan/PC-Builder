"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UseCasePicker } from "./UseCasePicker";
import { BudgetSlider } from "./BudgetSlider";
import { BuildResults } from "./BuildResults";
import { recommend } from "@/lib/recommender";
import type { UseCase } from "@/types/pc";
import { Wand2 } from "lucide-react";

export function PCBuilderApp() {
  const [useCase, setUseCase] = useState<UseCase | null>(null);
  const [budget, setBudget] = useState(8000);
  const [submitted, setSubmitted] = useState(false);

  const recommendation = useMemo(
    () => (useCase && submitted ? recommend(useCase, budget) : null),
    [useCase, budget, submitted],
  );

  const canSubmit = useCase !== null;

  return (
    <div className="space-y-8">
      <Card className="p-6 sm:p-8 space-y-8">
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex size-7 items-center justify-center rounded-full bg-orange-500 text-white text-sm font-bold">
              1
            </span>
            <h2 className="text-lg sm:text-xl font-semibold">
              What will you use it for?
            </h2>
          </div>
          <UseCasePicker value={useCase} onChange={setUseCase} />
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex size-7 items-center justify-center rounded-full bg-orange-500 text-white text-sm font-bold">
              2
            </span>
            <h2 className="text-lg sm:text-xl font-semibold">
              What&apos;s your budget?
            </h2>
          </div>
          <BudgetSlider value={budget} onChange={setBudget} />
        </section>

        <Button
          size="lg"
          onClick={() => setSubmitted(true)}
          disabled={!canSubmit}
          className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600"
        >
          <Wand2 className="size-4 mr-2" />
          Build my PC
        </Button>
      </Card>

      {recommendation && <BuildResults rec={recommendation} />}
    </div>
  );
}
