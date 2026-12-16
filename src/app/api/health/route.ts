import { NextResponse } from "next/server";
import {
  isGeminiConfigured,
  isMandiApiConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

export async function GET() {
  return NextResponse.json({
    ok: true,
    integrations: {
      supabase: isSupabaseConfigured(),
      gemini: isGeminiConfigured(),
      mandiAgmarknet: isMandiApiConfigured(),
      openMeteoWeather: true,
    },
    timestamp: new Date().toISOString(),
  });
}
