export type ComponentType =
  | "cpu"
  | "gpu"
  | "motherboard"
  | "ram"
  | "storage"
  | "psu"
  | "case"
  | "cooler";

export const COMPONENT_TYPES: ComponentType[] = [
  "cpu",
  "gpu",
  "motherboard",
  "ram",
  "storage",
  "psu",
  "case",
  "cooler",
];

export type UseCase =
  | "gaming-1080p"
  | "gaming-1440p"
  | "gaming-4k"
  | "video-editing"
  | "streaming"
  | "3d-rendering"
  | "office";

export type BudgetTier = "entry" | "mid" | "high" | "enthusiast";

export type PCComponent = {
  id: string;
  type: ComponentType;
  name: string;
  brand: string;
  price: number;
  specs: Record<string, string>;
  performance: number;
  blurb: string;
  socket?: string;
  ramType?: "DDR4" | "DDR5";
};

export type Build = {
  cpu: PCComponent;
  gpu: PCComponent;
  motherboard: PCComponent;
  ram: PCComponent;
  storage: PCComponent;
  psu: PCComponent;
  case: PCComponent;
  cooler: PCComponent;
};

export type Recommendation = {
  build: Build;
  totalPrice: number;
  useCases: UseCase[];
  primaryUseCase: UseCase;
  budgetTier: BudgetTier;
  rationale: string;
};

export const USE_CASE_LABELS: Record<UseCase, { he: string; en: string; description: string }> = {
  "gaming-1080p": {
    he: "גיימינג 1080p",
    en: "Gaming 1080p",
    description: "Esports and most AAA titles at high settings, 60-144 FPS",
  },
  "gaming-1440p": {
    he: "גיימינג 1440p",
    en: "Gaming 1440p",
    description: "AAA titles at high settings, ray tracing on demanding games",
  },
  "gaming-4k": {
    he: "גיימינג 4K",
    en: "Gaming 4K",
    description: "AAA titles at max settings, full ray tracing, 60+ FPS",
  },
  "video-editing": {
    he: "עריכת וידאו",
    en: "Video Editing",
    description: "DaVinci Resolve / Premiere Pro, 4K timelines, color grading",
  },
  streaming: {
    he: "סטרימינג",
    en: "Streaming",
    description: "Live streaming with OBS, simultaneous gaming + encoding",
  },
  "3d-rendering": {
    he: "עיצוב ורנדור 3D",
    en: "3D Rendering",
    description: "Blender, Cinema 4D, Maya, GPU-heavy compute workloads",
  },
  office: {
    he: "משרדי",
    en: "Office",
    description: "Browsing, documents, video calls, light multitasking",
  },
};

export const BUDGET_TIER_RANGES: Record<BudgetTier, { min: number; max: number; label: string }> = {
  entry: { min: 3500, max: 5500, label: "Entry" },
  mid: { min: 5500, max: 9000, label: "Mid" },
  high: { min: 9000, max: 15000, label: "High" },
  enthusiast: { min: 15000, max: 30000, label: "Enthusiast" },
};
