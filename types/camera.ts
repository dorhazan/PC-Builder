export type CameraGearType =
  | "body"
  | "lens"
  | "memoryCard"
  | "tripod"
  | "bag"
  | "battery";

export const CAMERA_GEAR_TYPES: CameraGearType[] = [
  "body",
  "lens",
  "memoryCard",
  "tripod",
  "bag",
  "battery",
];

export type CameraUseCase =
  | "beginner"
  | "travel"
  | "portrait"
  | "sports"
  | "video"
  | "professional";

export type CameraTier = "entry" | "mid" | "high" | "pro";

export type Mount = "Sony-E" | "Canon-RF" | "Nikon-Z" | "Fuji-X" | "MFT" | "any";

export type SensorSize = "MFT" | "APS-C" | "FF" | "MF";

export type CameraGear = {
  id: string;
  type: CameraGearType;
  name: string;
  brand: string;
  price: number;
  specs: Record<string, string>;
  performance: number;
  blurb: string;
  mount?: Mount;
  sensorSize?: SensorSize;
};

export type CameraKit = {
  body: CameraGear;
  lens: CameraGear;
  memoryCard: CameraGear;
  tripod: CameraGear;
  bag: CameraGear;
  battery: CameraGear;
};

export type CameraRecommendation = {
  kit: CameraKit;
  totalPrice: number;
  useCases: CameraUseCase[];
  primaryUseCase: CameraUseCase;
  tier: CameraTier;
  rationale: string;
};

export const CAMERA_TIER_RANGES: Record<CameraTier, { min: number; max: number; label: string }> = {
  entry: { min: 3000, max: 7000, label: "Entry" },
  mid: { min: 7000, max: 14000, label: "Mid" },
  high: { min: 14000, max: 25000, label: "High" },
  pro: { min: 25000, max: 60000, label: "Pro" },
};
