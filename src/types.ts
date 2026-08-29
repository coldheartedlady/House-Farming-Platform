export type AppView =
  | "landing"
  | "dashboard"
  | "garden"
  | "plant-detail"
  | "diagnosis"
  | "ai-chat"
  | "onboarding";

export interface Plant {
  id: string;
  name: string;
  variety: string;
  scientificName: string;
  stage: "Germination" | "Vegetative" | "Flowering" | "Fruiting" | "Harvest Ready";
  daysOld: number;
  healthIndex: number;
  moisture: string;
  moisturePercentage: number;
  moistureStatus: "Optimal" | "Low" | "High";
  dli: string;
  dliValue: number;
  temperature: number;
  lightHours: number;
  nutritionStatus: string;
  npkRatio: string;
  plantedDate: string;
  expectedHarvestDate: string;
  location: string;
  batchId: string;
  imageUrl: string;
  aiInsight: string;
  notes?: string;
  timeline: {
    day: number;
    title: string;
    description: string;
    completed: boolean;
    active?: boolean;
    icon: string;
  }[];
}

export interface GardenTask {
  id: string;
  title: string;
  due: string;
  priority: "High Priority" | "Routine" | "Nutrition" | "Urgent";
  plantName: string;
  plantId?: string;
  zone: string;
  amount?: string;
  icon: string;
  completed: boolean;
}

export interface DiagnosticResult {
  id: string;
  date: string;
  plantName: string;
  imageUrl: string;
  diagnosisName: string;
  confidence: number;
  severity: "Low" | "Moderate" | "High" | "Critical";
  summary: string;
  keyEvidence: string[];
  environmentCheck: string;
  actionPlan: string[];
  recommendedNutrientOrTreatment?: string;
  followUpAdvice?: string;
  isFlagged?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  diagnosticData?: {
    title: string;
    confidence: number;
    causes: string[];
    checks: string[];
    actions: string[];
  } | null;
  image?: string;
  isLiked?: boolean | null;
}

export interface OnboardingData {
  location: "balcony" | "terrace" | "indoor" | "garden";
  sunlight: "full" | "partial" | "low" | "growlight";
  systemType: "hydroponic" | "soil_pots" | "raised_beds" | "aeroponic";
  crops: string[];
  experience: "beginner" | "intermediate" | "expert";
  gardenName: string;
  climateCity?: string;
}

export interface GardenHealth {
  water: number;
  nutrition: number;
  sunlight: number;
  pestRisk: "Low" | "Moderate" | "High";
  overallScore: number;
  status: "Optimal" | "Good" | "Attention Needed";
}

export interface Microclimate {
  temperature: number;
  humidity: number;
  condition: string;
  icon: string;
  aiNote: string;
}
