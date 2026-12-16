export interface FarmerProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  state: string;
  district: string;
  village: string;
  preferred_language: "en" | "hi";
  total_land_acres: number;
  primary_soil_type: string;
}

export interface FarmPlot {
  id: string;
  name: string;
  state: string;
  district: string;
  village: string;
  area_acres: number;
  soil_type: string;
  soil_ph: number;
  nitrogen?: number | null;
  phosphorus?: number | null;
  potassium?: number | null;
  irrigation_type: string;
  latitude?: number | null;
  longitude?: number | null;
  created_at?: string;
}

export interface CropRecord {
  id: string;
  farm_id?: string | null;
  crop_name: string;
  variety: string;
  season: "Kharif" | "Rabi" | "Zaid";
  sowing_date: string;
  expected_harvest_date: string;
  actual_harvest_date?: string | null;
  area_acres: number;
  status: "planned" | "active" | "harvested";
  health_status: "good" | "watch" | "attention";
  notes: string;
}

export interface DiseaseScanRecord {
  id: string;
  farm_id?: string | null;
  crop_name: string;
  image_preview?: string | null;
  identified_disease: string;
  is_uncertain: boolean;
  confidence_score?: number | null;
  symptoms: string[];
  preventive_measures: string[];
  treatment_guidance: string[];
  safety_warnings: string[];
  created_at: string;
}

export interface AiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface AiConversationRecord {
  id: string;
  title: string;
  language: string;
  updated_at: string;
  messages: AiChatMessage[];
}

export interface SavedRecommendationRecord {
  id: string;
  farm_id?: string | null;
  recommendation_type: "crop" | "fertilizer" | "irrigation";
  title: string;
  input_payload: Record<string, unknown>;
  result_payload: Record<string, unknown>;
  created_at: string;
}

export interface FarmingActivityRecord {
  id: string;
  farm_id?: string | null;
  crop_id?: string | null;
  activity_type: string;
  title: string;
  activity_date: string;
  notes: string;
}

export interface FarmingExpenseRecord {
  id: string;
  farm_id?: string | null;
  crop_id?: string | null;
  transaction_type: "expense" | "income";
  category: string;
  description: string;
  amount_inr: number;
  expense_date: string;
}

export interface NotificationRecord {
  id: string;
  title: string;
  message: string;
  category: string;
  severity: "info" | "warning" | "critical";
  is_read: boolean;
  action_url: string;
  created_at: string;
}
