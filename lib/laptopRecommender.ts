import { LAPTOPS } from "@/lib/data/laptops";
import type {
  Laptop,
  LaptopRecommendation,
  LaptopTier,
  LaptopUseCase,
} from "@/types/laptop";
import { LAPTOP_TIER_RANGES } from "@/types/laptop";

export function tierFromLaptopBudget(budget: number): LaptopTier {
  if (budget < LAPTOP_TIER_RANGES.budget.max) return "budget";
  if (budget < LAPTOP_TIER_RANGES.mid.max) return "mid";
  if (budget < LAPTOP_TIER_RANGES.high.max) return "high";
  return "pro";
}

function scoreLaptop(laptop: Laptop, useCases: LaptopUseCase[]): number {
  // Average score across selected use cases
  const sum = useCases.reduce((s, uc) => s + laptop.scores[uc], 0);
  return sum / useCases.length;
}

function primary(useCases: LaptopUseCase[], laptop: Laptop): LaptopUseCase {
  // The one with highest individual score wins as the "primary fit"
  return useCases.slice().sort((a, b) => laptop.scores[b] - laptop.scores[a])[0];
}

export function recommendLaptop(
  useCases: LaptopUseCase[],
  budget: number,
): LaptopRecommendation {
  if (useCases.length === 0) throw new Error("At least one use case required");

  // Within budget +10% tolerance
  const inBudget = LAPTOPS.filter((l) => l.price <= budget * 1.10);
  const pool = inBudget.length > 0 ? inBudget : LAPTOPS;

  // Score each laptop on the chosen use cases
  const scored = pool.map((l) => ({ laptop: l, score: scoreLaptop(l, useCases) }));

  // Sort: highest score first, then prefer fitting budget more closely (lower price wins on ties)
  scored.sort((a, b) => {
    if (Math.abs(b.score - a.score) > 1) return b.score - a.score;
    return a.laptop.price - b.laptop.price;
  });

  const best = scored[0];
  const tier = tierFromLaptopBudget(budget);
  const primaryUC = primary(useCases, best.laptop);

  return {
    laptop: best.laptop,
    useCases,
    primaryUseCase: primaryUC,
    tier,
    totalPrice: best.laptop.price,
    matchScore: Math.round(best.score),
    rationale: laptopRationale(best.laptop, useCases, primaryUC, tier, best.score),
  };
}

function laptopRationale(
  laptop: Laptop,
  useCases: LaptopUseCase[],
  primary: LaptopUseCase,
  tier: LaptopTier,
  score: number,
): string {
  const parts: string[] = [];

  const useCaseHints: Record<LaptopUseCase, string> = {
    gaming: `For gaming we prioritized the GPU and high-refresh display. The ${laptop.name} has ${laptop.specs.gpu} and ${laptop.specs.screen}.`,
    creative: `For creative work the screen and the GPU compute matter most. The ${laptop.name}'s ${laptop.specs.screen} and ${laptop.specs.gpu} handle 4K editing and color grading.`,
    programming: `For programming we wanted lots of RAM and a good keyboard. The ${laptop.name} comes with ${laptop.specs.ram} and a long battery life.`,
    office: `For office work we picked a balance of portability, battery, and screen quality. ${laptop.specs.battery} battery means it survives a workday off-charger.`,
    student: `For students we balanced price, weight, and battery. The ${laptop.name} weighs ${laptop.specs.weight} — easy to carry between classes.`,
    ultraportable: `For maximum portability we picked the lightest viable option. The ${laptop.name} weighs only ${laptop.specs.weight}.`,
  };

  if (useCases.length > 1) {
    parts.push(`Optimized for ${useCases.join(" + ")}. Match score: ${Math.round(score)}/100.`);
  }
  parts.push(useCaseHints[primary]);

  if (tier === "budget") {
    parts.push("Budget tier — best laptop you can get for the money. You'll get years of use.");
  } else if (tier === "pro") {
    parts.push("Pro tier — no compromises. Optimized for paid creative or competitive gaming.");
  }

  return parts.join(" ");
}
