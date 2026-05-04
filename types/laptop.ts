export type LaptopUseCase =
  | "gaming"
  | "creative"
  | "programming"
  | "office"
  | "student"
  | "ultraportable";

export const LAPTOP_USE_CASES: LaptopUseCase[] = [
  "gaming",
  "creative",
  "programming",
  "office",
  "student",
  "ultraportable",
];

export type LaptopTier = "budget" | "mid" | "high" | "pro";

export type Laptop = {
  id: string;
  name: string;
  brand: string;
  price: number;
  specs: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    screen: string;
    battery: string;
    weight: string;
  };
  scores: Record<LaptopUseCase, number>;
  blurb: string;
  os: "Windows" | "macOS" | "ChromeOS" | "Linux";
};

export type LaptopRecommendation = {
  laptop: Laptop;
  useCases: LaptopUseCase[];
  primaryUseCase: LaptopUseCase;
  tier: LaptopTier;
  totalPrice: number;
  matchScore: number;
  rationale: string;
};

export const LAPTOP_TIER_RANGES: Record<LaptopTier, { min: number; max: number; label: string }> = {
  budget:   { min: 2500, max: 5000, label: "Budget" },
  mid:      { min: 5000, max: 9000, label: "Mid" },
  high:     { min: 9000, max: 15000, label: "High" },
  pro:      { min: 15000, max: 30000, label: "Pro" },
};
