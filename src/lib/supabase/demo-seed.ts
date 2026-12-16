import {
  AiConversationRecord,
  CropRecord,
  DiseaseScanRecord,
  FarmerProfile,
  FarmingActivityRecord,
  FarmingExpenseRecord,
  FarmPlot,
  NotificationRecord,
  SavedRecommendationRecord,
} from "@/types/farm";

export interface DemoStoreState {
  profile: FarmerProfile;
  farms: FarmPlot[];
  crops: CropRecord[];
  diseaseScans: DiseaseScanRecord[];
  conversations: AiConversationRecord[];
  savedRecommendations: SavedRecommendationRecord[];
  activities: FarmingActivityRecord[];
  expenses: FarmingExpenseRecord[];
  notifications: NotificationRecord[];
}

export function createInitialDemoState(): DemoStoreState {
  return {
    profile: {
      id: "demo-farmer",
      full_name: "Rajesh Patel (Demo Profile)",
      email: "demo.farmer@krishimitra.local",
      phone: "+91 98765 00000",
      state: "Madhya Pradesh",
      district: "Indore",
      village: "Sanwer (Sample)",
      preferred_language: "en",
      total_land_acres: 6.5,
      primary_soil_type: "Black (Regur)",
    },
    farms: [
      {
        id: "demo-farm-1",
        name: "North Black-Soil Plot (Sample)",
        state: "Madhya Pradesh",
        district: "Indore",
        village: "Sanwer",
        area_acres: 4.0,
        soil_type: "Black (Regur)",
        soil_ph: 7.2,
        nitrogen: 210,
        phosphorus: 28,
        potassium: 310,
        irrigation_type: "Drip + Tube Well",
        latitude: 22.9716,
        longitude: 75.8266,
      },
      {
        id: "demo-farm-2",
        name: "Canal Road Plot (Sample)",
        state: "Madhya Pradesh",
        district: "Indore",
        village: "Sanwer",
        area_acres: 2.5,
        soil_type: "Loamy",
        soil_ph: 6.9,
        nitrogen: 185,
        phosphorus: 22,
        potassium: 265,
        irrigation_type: "Sprinkler",
        latitude: 22.952,
        longitude: 75.849,
      },
    ],
    crops: [
      {
        id: "demo-crop-1",
        farm_id: "demo-farm-1",
        crop_name: "Wheat (Lokwan)",
        variety: "Lokwan",
        season: "Rabi",
        sowing_date: "2026-11-18",
        expected_harvest_date: "2027-03-22",
        area_acres: 4.0,
        status: "active",
        health_status: "good",
        notes: "CRI irrigation completed at 21 DAS. Sample record.",
      },
      {
        id: "demo-crop-2",
        farm_id: "demo-farm-2",
        crop_name: "Chickpea (Gram)",
        variety: "JG-11",
        season: "Rabi",
        sowing_date: "2026-11-05",
        expected_harvest_date: "2027-02-28",
        area_acres: 2.5,
        status: "active",
        health_status: "watch",
        notes: "Pheromone traps installed for pod borer monitoring. Sample record.",
      },
    ],
    diseaseScans: [],
    conversations: [],
    savedRecommendations: [],
    activities: [
      {
        id: "demo-act-1",
        farm_id: "demo-farm-1",
        crop_id: "demo-crop-1",
        activity_type: "irrigation",
        title: "First CRI Irrigation — North Plot (Sample)",
        activity_date: "2026-12-09",
        notes: "Applied light sprinkler irrigation at crown root initiation stage.",
      },
      {
        id: "demo-act-2",
        farm_id: "demo-farm-2",
        crop_id: "demo-crop-2",
        activity_type: "scouting",
        title: "Pheromone Trap Installation — Gram (Sample)",
        activity_date: "2026-12-12",
        notes: "5 traps/acre placed to monitor Helicoverpa moths.",
      },
    ],
    expenses: [
      {
        id: "demo-exp-1",
        farm_id: "demo-farm-1",
        crop_id: "demo-crop-1",
        transaction_type: "expense",
        category: "Seeds",
        description: "Certified Lokwan Wheat Seed (Sample)",
        amount_inr: 6400,
        expense_date: "2026-11-16",
      },
      {
        id: "demo-exp-2",
        farm_id: "demo-farm-1",
        crop_id: "demo-crop-1",
        transaction_type: "expense",
        category: "Fertilizer",
        description: "Basal DAP & Vermicompost (Sample)",
        amount_inr: 4850,
        expense_date: "2026-11-18",
      },
      {
        id: "demo-exp-3",
        farm_id: "demo-farm-2",
        crop_id: "demo-crop-2",
        transaction_type: "expense",
        category: "Crop Protection",
        description: "Trichoderma & Pheromone Traps (Sample)",
        amount_inr: 1850,
        expense_date: "2026-12-10",
      },
    ],
    notifications: [
      {
        id: "demo-notif-1",
        title: "Demo Preview Mode Active",
        message:
          "You are exploring sample farmer records. Configure Supabase in .env.local to enable live cloud authentication and private PostgreSQL storage.",
        category: "system",
        severity: "info",
        is_read: false,
        action_url: "/profile",
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-notif-2",
        title: "Live Weather Integrated",
        message:
          "Open-Meteo live forecasts are active for your selected district without requiring an API key.",
        category: "weather",
        severity: "info",
        is_read: false,
        action_url: "/weather",
        created_at: new Date().toISOString(),
      },
    ],
  };
}
