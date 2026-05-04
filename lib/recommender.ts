import {
  ALL_COMPONENTS,
  CPUS,
  GPUS,
  MOTHERBOARDS,
  RAM,
  STORAGE,
  PSUS,
  CASES,
  COOLERS,
} from "@/lib/data/components";
import type {
  Build,
  BudgetTier,
  ComponentType,
  PCComponent,
  Recommendation,
  UseCase,
} from "@/types/pc";
import { BUDGET_TIER_RANGES, COMPONENT_TYPES, USE_CASE_LABELS } from "@/types/pc";

type AllocationMap = Record<ComponentType, number>;

const ALLOCATIONS: Record<UseCase, AllocationMap> = {
  "gaming-1080p":  { cpu: 0.15, gpu: 0.32, motherboard: 0.10, ram: 0.07, storage: 0.10, psu: 0.10, case: 0.08, cooler: 0.08 },
  "gaming-1440p":  { cpu: 0.14, gpu: 0.40, motherboard: 0.10, ram: 0.07, storage: 0.10, psu: 0.08, case: 0.06, cooler: 0.05 },
  "gaming-4k":     { cpu: 0.12, gpu: 0.46, motherboard: 0.09, ram: 0.07, storage: 0.08, psu: 0.08, case: 0.06, cooler: 0.04 },
  "video-editing": { cpu: 0.24, gpu: 0.22, motherboard: 0.10, ram: 0.16, storage: 0.13, psu: 0.07, case: 0.04, cooler: 0.04 },
  streaming:       { cpu: 0.20, gpu: 0.30, motherboard: 0.10, ram: 0.10, storage: 0.10, psu: 0.08, case: 0.06, cooler: 0.06 },
  "3d-rendering":  { cpu: 0.26, gpu: 0.30, motherboard: 0.10, ram: 0.13, storage: 0.10, psu: 0.05, case: 0.03, cooler: 0.03 },
  office:          { cpu: 0.20, gpu: 0.05, motherboard: 0.15, ram: 0.10, storage: 0.20, psu: 0.10, case: 0.10, cooler: 0.10 },
};

const PERFORMANCE_FLOOR: Record<UseCase, Record<ComponentType, number>> = {
  "gaming-1080p":  { cpu: 50, gpu: 35, motherboard: 30, ram: 50, storage: 60, psu: 50, case: 60, cooler: 60 },
  "gaming-1440p":  { cpu: 60, gpu: 60, motherboard: 50, ram: 50, storage: 60, psu: 60, case: 60, cooler: 60 },
  "gaming-4k":     { cpu: 70, gpu: 80, motherboard: 50, ram: 75, storage: 60, psu: 60, case: 60, cooler: 60 },
  "video-editing": { cpu: 75, gpu: 60, motherboard: 50, ram: 75, storage: 80, psu: 60, case: 60, cooler: 65 },
  streaming:       { cpu: 75, gpu: 55, motherboard: 50, ram: 70, storage: 80, psu: 60, case: 60, cooler: 65 },
  "3d-rendering":  { cpu: 85, gpu: 75, motherboard: 50, ram: 90, storage: 80, psu: 60, case: 60, cooler: 70 },
  office:          { cpu: 50, gpu: 30, motherboard: 30, ram: 50, storage: 60, psu: 50, case: 60, cooler: 60 },
};

export function tierFromBudget(budget: number): BudgetTier {
  if (budget < BUDGET_TIER_RANGES.entry.max) return "entry";
  if (budget < BUDGET_TIER_RANGES.mid.max) return "mid";
  if (budget < BUDGET_TIER_RANGES.high.max) return "high";
  return "enthusiast";
}

function poolFor(type: ComponentType): PCComponent[] {
  switch (type) {
    case "cpu": return CPUS;
    case "gpu": return GPUS;
    case "motherboard": return MOTHERBOARDS;
    case "ram": return RAM;
    case "storage": return STORAGE;
    case "psu": return PSUS;
    case "case": return CASES;
    case "cooler": return COOLERS;
  }
}

type PickArgs = {
  type: ComponentType;
  targetPrice: number;
  minPerformance: number;
  filter?: (c: PCComponent) => boolean;
};

function pickBestWithin({ type, targetPrice, minPerformance, filter }: PickArgs): PCComponent {
  const pool = poolFor(type).filter((c) => (filter ? filter(c) : true));
  const within = pool.filter((c) => c.price <= targetPrice * 1.15 && c.performance >= minPerformance);
  if (within.length > 0) {
    return within.sort((a, b) => b.performance - a.performance)[0];
  }
  // fallback: cheapest meeting the performance floor
  const meeting = pool.filter((c) => c.performance >= minPerformance);
  if (meeting.length > 0) return meeting.sort((a, b) => a.price - b.price)[0];
  // last resort: highest perf in pool that fits target
  const fits = pool.filter((c) => c.price <= targetPrice * 1.15);
  if (fits.length > 0) return fits.sort((a, b) => b.performance - a.performance)[0];
  return pool.sort((a, b) => a.price - b.price)[0];
}

function recommendedPSU(gpu: PCComponent, cpu: PCComponent): number {
  const gpuTDP = parseInt(gpu.specs.TDP || "200");
  const cpuTDP = parseInt(cpu.specs.TDP || "100");
  const total = gpuTDP + cpuTDP + 100;
  if (total < 500) return 550;
  if (total < 650) return 750;
  if (total < 850) return 850;
  return 1000;
}

function combineAllocations(useCases: UseCase[]): AllocationMap {
  const result = Object.fromEntries(COMPONENT_TYPES.map((t) => [t, 0])) as AllocationMap;
  for (const t of COMPONENT_TYPES) {
    for (const uc of useCases) {
      if (ALLOCATIONS[uc][t] > result[t]) result[t] = ALLOCATIONS[uc][t];
    }
  }
  const sum = Object.values(result).reduce((a, b) => a + b, 0) || 1;
  for (const t of COMPONENT_TYPES) result[t] = result[t] / sum;
  return result;
}

function combineFloors(useCases: UseCase[]): Record<ComponentType, number> {
  const result = Object.fromEntries(COMPONENT_TYPES.map((t) => [t, 0])) as Record<ComponentType, number>;
  for (const t of COMPONENT_TYPES) {
    for (const uc of useCases) {
      if (PERFORMANCE_FLOOR[uc][t] > result[t]) result[t] = PERFORMANCE_FLOOR[uc][t];
    }
  }
  return result;
}

function primaryUseCase(useCases: UseCase[]): UseCase {
  // Pick the most "demanding" use case based on sum of floors
  return useCases.slice().sort((a, b) => {
    const sa = Object.values(PERFORMANCE_FLOOR[a]).reduce((x, y) => x + y, 0);
    const sb = Object.values(PERFORMANCE_FLOOR[b]).reduce((x, y) => x + y, 0);
    return sb - sa;
  })[0];
}

export function recommend(useCases: UseCase[], budget: number): Recommendation {
  if (useCases.length === 0) throw new Error("At least one use case is required");
  const allocations = combineAllocations(useCases);
  const floors = combineFloors(useCases);
  const primary = primaryUseCase(useCases);

  // 1. CPU first - establishes the socket
  const cpu = pickBestWithin({
    type: "cpu",
    targetPrice: budget * allocations.cpu,
    minPerformance: floors.cpu,
  });

  // 2. Motherboard must match CPU socket
  const motherboard = pickBestWithin({
    type: "motherboard",
    targetPrice: budget * allocations.motherboard,
    minPerformance: floors.motherboard,
    filter: (c) => c.socket === cpu.socket,
  });

  // 3. RAM must match motherboard's RAM type
  const ram = pickBestWithin({
    type: "ram",
    targetPrice: budget * allocations.ram,
    minPerformance: floors.ram,
    filter: (c) => c.ramType === motherboard.ramType,
  });

  // 4. GPU
  const gpu = pickBestWithin({
    type: "gpu",
    targetPrice: budget * allocations.gpu,
    minPerformance: floors.gpu,
  });

  // 5. Storage, case, cooler
  const storage = pickBestWithin({
    type: "storage",
    targetPrice: budget * allocations.storage,
    minPerformance: floors.storage,
  });
  const cse = pickBestWithin({
    type: "case",
    targetPrice: budget * allocations.case,
    minPerformance: floors.case,
  });
  const cooler = pickBestWithin({
    type: "cooler",
    targetPrice: budget * allocations.cooler,
    minPerformance: floors.cooler,
  });

  // 6. PSU - sized to fit the actual GPU + CPU
  const minWatts = recommendedPSU(gpu, cpu);
  const psu = (() => {
    const pool = PSUS.filter((p) => parseInt(p.specs.Wattage) >= minWatts);
    if (pool.length === 0) return PSUS.sort((a, b) => parseInt(b.specs.Wattage) - parseInt(a.specs.Wattage))[0];
    return pool.sort((a, b) => a.price - b.price)[0];
  })();

  const build: Build = { cpu, gpu, motherboard, ram, storage, psu, case: cse, cooler };
  const totalPrice = Object.values(build).reduce((sum, c) => sum + c.price, 0);
  const budgetTier = tierFromBudget(budget);

  return {
    build,
    totalPrice,
    useCases,
    primaryUseCase: primary,
    budgetTier,
    rationale: buildRationale(build, useCases, primary, budget),
  };
}

function buildRationale(build: Build, useCases: UseCase[], primary: UseCase, budget: number): string {
  const parts: string[] = [];
  const tier = tierFromBudget(budget);

  if (useCases.length > 1) {
    const labels = useCases.map((uc) => USE_CASE_LABELS[uc].en).join(" + ");
    parts.push(
      `Optimized for ${labels}. We took the most demanding requirement for each component, so this build handles all of them without bottlenecks.`
    );
  }

  if (primary.startsWith("gaming")) {
    parts.push(
      `The GPU is the single most important component for gaming, so we put the largest share of the budget into the ${build.gpu.name}.`
    );
  } else if (primary === "video-editing" || primary === "3d-rendering") {
    parts.push(
      `${primary === "video-editing" ? "Video editing" : "3D rendering"} is CPU and RAM heavy, so we spent more on the ${build.cpu.name} and a ${build.ram.specs.Capacity} kit.`
    );
  } else if (primary === "streaming") {
    parts.push(
      `Streaming needs balance: enough CPU cores for encoding next to gaming-class GPU power. The ${build.cpu.name} + ${build.gpu.name} combo handles both.`
    );
  } else {
    parts.push(`For office/general work we kept the GPU minimal and prioritized fast storage and quiet operation.`);
  }

  parts.push(
    `The ${build.psu.name} is sized with headroom for the ${build.gpu.name} (${build.gpu.specs.TDP || "—"} TDP). All components are compatible (${build.cpu.socket} socket, ${build.motherboard.ramType}).`
  );

  if (tier === "entry") {
    parts.push(`Entry tier — every shekel counts. Skipped RGB, single-tower air cooler.`);
  } else if (tier === "enthusiast") {
    parts.push(`Enthusiast tier — performance over budget. AIO cooling, top-tier PSU, premium board for future upgrades.`);
  }

  return parts.join(" ");
}

export function listAllComponents() {
  return ALL_COMPONENTS;
}
