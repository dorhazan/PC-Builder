import {
  BODIES,
  LENSES,
  MEMORY_CARDS,
  TRIPODS,
  BAGS,
  BATTERIES,
} from "@/lib/data/cameras";
import type {
  CameraGear,
  CameraGearType,
  CameraKit,
  CameraRecommendation,
  CameraTier,
  CameraUseCase,
} from "@/types/camera";
import { CAMERA_TIER_RANGES, CAMERA_GEAR_TYPES } from "@/types/camera";

type AllocationMap = Record<CameraGearType, number>;

const ALLOCATIONS: Record<CameraUseCase, AllocationMap> = {
  beginner:     { body: 0.50, lens: 0.25, memoryCard: 0.05, tripod: 0.05, bag: 0.10, battery: 0.05 },
  travel:       { body: 0.45, lens: 0.30, memoryCard: 0.05, tripod: 0.08, bag: 0.07, battery: 0.05 },
  portrait:     { body: 0.40, lens: 0.45, memoryCard: 0.05, tripod: 0.02, bag: 0.05, battery: 0.03 },
  sports:       { body: 0.45, lens: 0.40, memoryCard: 0.05, tripod: 0.02, bag: 0.05, battery: 0.03 },
  video:        { body: 0.45, lens: 0.30, memoryCard: 0.10, tripod: 0.05, bag: 0.05, battery: 0.05 },
  professional: { body: 0.40, lens: 0.40, memoryCard: 0.05, tripod: 0.05, bag: 0.05, battery: 0.05 },
};

const PERFORMANCE_FLOOR: Record<CameraUseCase, Record<CameraGearType, number>> = {
  beginner:     { body: 40, lens: 40, memoryCard: 50, tripod: 40, bag: 40, battery: 50 },
  travel:       { body: 50, lens: 55, memoryCard: 60, tripod: 70, bag: 70, battery: 50 },
  portrait:     { body: 60, lens: 60, memoryCard: 60, tripod: 40, bag: 50, battery: 50 },
  sports:       { body: 70, lens: 80, memoryCard: 70, tripod: 40, bag: 60, battery: 80 },
  video:        { body: 70, lens: 60, memoryCard: 90, tripod: 60, bag: 60, battery: 80 },
  professional: { body: 85, lens: 85, memoryCard: 80, tripod: 70, bag: 80, battery: 80 },
};

export function tierFromCameraBudget(budget: number): CameraTier {
  if (budget < CAMERA_TIER_RANGES.entry.max) return "entry";
  if (budget < CAMERA_TIER_RANGES.mid.max) return "mid";
  if (budget < CAMERA_TIER_RANGES.high.max) return "high";
  return "pro";
}

function poolFor(type: CameraGearType): CameraGear[] {
  switch (type) {
    case "body": return BODIES;
    case "lens": return LENSES;
    case "memoryCard": return MEMORY_CARDS;
    case "tripod": return TRIPODS;
    case "bag": return BAGS;
    case "battery": return BATTERIES;
  }
}

function combineAllocations(useCases: CameraUseCase[]): AllocationMap {
  const result = Object.fromEntries(CAMERA_GEAR_TYPES.map((t) => [t, 0])) as AllocationMap;
  for (const t of CAMERA_GEAR_TYPES) {
    for (const uc of useCases) if (ALLOCATIONS[uc][t] > result[t]) result[t] = ALLOCATIONS[uc][t];
  }
  const sum = Object.values(result).reduce((a, b) => a + b, 0) || 1;
  for (const t of CAMERA_GEAR_TYPES) result[t] = result[t] / sum;
  return result;
}

function combineFloors(useCases: CameraUseCase[]): Record<CameraGearType, number> {
  const result = Object.fromEntries(CAMERA_GEAR_TYPES.map((t) => [t, 0])) as Record<CameraGearType, number>;
  for (const t of CAMERA_GEAR_TYPES) {
    for (const uc of useCases) if (PERFORMANCE_FLOOR[uc][t] > result[t]) result[t] = PERFORMANCE_FLOOR[uc][t];
  }
  return result;
}

function primary(useCases: CameraUseCase[]): CameraUseCase {
  return useCases.slice().sort((a, b) => {
    const sa = Object.values(PERFORMANCE_FLOOR[a]).reduce((x, y) => x + y, 0);
    const sb = Object.values(PERFORMANCE_FLOOR[b]).reduce((x, y) => x + y, 0);
    return sb - sa;
  })[0];
}

type PickArgs = {
  type: CameraGearType;
  targetPrice: number;
  minPerformance: number;
  filter?: (g: CameraGear) => boolean;
};

function pickBestWithin({ type, targetPrice, minPerformance, filter }: PickArgs): CameraGear {
  const pool = poolFor(type).filter((g) => (filter ? filter(g) : true));
  // 1. Best within budget that also meets the use-case floor
  const ideal = pool.filter((g) => g.price <= targetPrice * 1.20 && g.performance >= minPerformance);
  if (ideal.length > 0) return ideal.sort((a, b) => b.performance - a.performance)[0];
  // 2. Stay in budget, drop floor
  const inBudget = pool.filter((g) => g.price <= targetPrice * 1.20);
  if (inBudget.length > 0) return inBudget.sort((a, b) => b.performance - a.performance)[0];
  // 3. Even cheapest is over budget — return cheapest
  return pool.sort((a, b) => a.price - b.price)[0];
}

export function recommendCamera(
  useCases: CameraUseCase[],
  budget: number,
): CameraRecommendation {
  if (useCases.length === 0) throw new Error("At least one use case is required");
  const allocations = combineAllocations(useCases);
  const floors = combineFloors(useCases);
  const primaryUC = primary(useCases);

  const body = pickBestWithin({
    type: "body",
    targetPrice: budget * allocations.body,
    minPerformance: floors.body,
  });

  // Lens must match body's mount
  const lens = pickBestWithin({
    type: "lens",
    targetPrice: budget * allocations.lens,
    minPerformance: floors.lens,
    filter: (g) => g.mount === body.mount,
  });

  // Sports + 8K video want CFexpress; everything else, fast SD
  const wantsCFExpress = primaryUC === "video" || primaryUC === "professional" || primaryUC === "sports";

  const memoryCard = pickBestWithin({
    type: "memoryCard",
    targetPrice: budget * allocations.memoryCard,
    minPerformance: floors.memoryCard,
    filter: wantsCFExpress
      ? () => true
      : (g) => !g.specs.Type?.includes("CFexpress"),
  });

  const tripod = pickBestWithin({
    type: "tripod",
    targetPrice: budget * allocations.tripod,
    minPerformance: floors.tripod,
  });

  const bag = pickBestWithin({
    type: "bag",
    targetPrice: budget * allocations.bag,
    minPerformance: floors.bag,
  });

  const battery = pickBestWithin({
    type: "battery",
    targetPrice: budget * allocations.battery,
    minPerformance: floors.battery,
  });

  const kit: CameraKit = { body, lens, memoryCard, tripod, bag, battery };
  const totalPrice = Object.values(kit).reduce((sum, g) => sum + g.price, 0);
  const tier = tierFromCameraBudget(budget);

  return {
    kit,
    totalPrice,
    useCases,
    primaryUseCase: primaryUC,
    tier,
    rationale: cameraRationale(kit, useCases, primaryUC, tier),
  };
}

function cameraRationale(
  kit: CameraKit,
  useCases: CameraUseCase[],
  primary: CameraUseCase,
  tier: CameraTier,
): string {
  const parts: string[] = [];

  const useCaseHints: Record<CameraUseCase, string> = {
    beginner: `For someone starting out, we picked an approachable body (${kit.body.name}) and a versatile lens you'll learn on for years.`,
    travel: `For travel we prioritized a lightweight body (${kit.body.name}) and a small zoom (${kit.lens.name}) that covers wide to short tele.`,
    portrait: `For portraits the lens does most of the work — we put extra budget into the ${kit.lens.name} for subject separation.`,
    sports: `Sports needs reach and speed. The ${kit.body.name} with ${kit.lens.name} gives you both autofocus and focal length.`,
    video: `Video puts pressure on the body's processor and the card's write speed. We picked the ${kit.body.name} with a fast ${kit.memoryCard.name}.`,
    professional: `Pro use needs reliable backup and speed. Top-tier body, fast card, and a sturdy bag round out the kit.`,
  };

  if (useCases.length > 1) {
    parts.push(
      `Optimized for ${useCases.join(" + ")}. We took the most demanding requirement for each gear category.`
    );
  }
  parts.push(useCaseHints[primary]);

  parts.push(
    `The ${kit.lens.name} is mount-compatible (${kit.body.mount}). All other items are universal accessories.`
  );

  if (tier === "entry") {
    parts.push(`Entry tier — solid starter kit. You can grow into more lenses later.`);
  } else if (tier === "pro") {
    parts.push(`Pro tier — built for paid work. Backup-friendly card, durable bag.`);
  }

  return parts.join(" ");
}
