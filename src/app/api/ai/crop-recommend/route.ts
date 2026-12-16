import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import { z } from "zod";
import { DEFAULT_GEMINI_MODEL, getGeminiClient } from "@/lib/ai/gemini";

const cropReqSchema = z.object({
  state: z.string().min(1),
  district: z.string().min(1),
  soilType: z.string().min(1),
  soilPh: z.number().min(3.5).max(10),
  nitrogen: z.number().nullable().optional(),
  phosphorus: z.number().nullable().optional(),
  potassium: z.number().nullable().optional(),
  landAreaAcres: z.number().min(0.1).max(10000),
  irrigationAvailability: z.string().min(1),
  season: z.enum(["Kharif", "Rabi", "Zaid"]),
  language: z.enum(["en", "hi"]).default("en"),
});

export async function POST(request: NextRequest) {
  const ai = getGeminiClient();
  if (!ai) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Gemini API key (GEMINI_API_KEY) is not configured on the server.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = cropReqSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review your soil and location input values.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const langInstruction =
      d.language === "hi"
        ? "Write all textual explanations in natural, clear Hindi (Devanagari)."
        : "Write all textual explanations in clear English.";

    const prompt = `Recommend 3 suitable crops for an Indian farm with these conditions:
- Location: ${d.district}, ${d.state}
- Soil Type: ${d.soilType}, Soil pH: ${d.soilPh}
- Soil Nutrients (kg/ha): N=${d.nitrogen ?? "Not provided"}, P=${
      d.phosphorus ?? "Not provided"
    }, K=${d.potassium ?? "Not provided"}
- Land Area: ${d.landAreaAcres} acres
- Irrigation Availability: ${d.irrigationAvailability}
- Season: ${d.season}

${langInstruction}
Rules:
1. Base recommendations on Indian agro-climatic realities for ${d.state} in ${d.season} season.
2. Never guarantee yield or profits. For estimated profitability, provide realistic cost & return ranges in INR and explicitly state all assumptions (seed/input costs, average yield per acre, assumed market price per quintal, weather dependence).
3. Include specific weather, pest, and market risks for each crop.`;

    const response = await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summaryNote: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  cropName: { type: Type.STRING },
                  suitabilityScore: { type: Type.NUMBER },
                  reasons: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  suitableSeason: { type: Type.STRING },
                  waterRequirement: { type: Type.STRING },
                  cultivationDuration: { type: Type.STRING },
                  potentialRisks: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  estimatedProfitability: {
                    type: Type.OBJECT,
                    properties: {
                      estimatedCostPerAcreInr: { type: Type.STRING },
                      estimatedGrossReturnPerAcreInr: { type: Type.STRING },
                      estimatedNetMarginPerAcreInr: { type: Type.STRING },
                      assumptions: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                    },
                    required: [
                      "estimatedCostPerAcreInr",
                      "estimatedGrossReturnPerAcreInr",
                      "estimatedNetMarginPerAcreInr",
                      "assumptions",
                    ],
                  },
                },
                required: [
                  "cropName",
                  "suitabilityScore",
                  "reasons",
                  "suitableSeason",
                  "waterRequirement",
                  "cultivationDuration",
                  "potentialRisks",
                  "estimatedProfitability",
                ],
              },
            },
          },
          required: ["summaryNote", "recommendations"],
        },
      },
    });

    if (!response.text) {
      return NextResponse.json(
        { ok: false, error: "Empty response from Gemini." },
        { status: 502 }
      );
    }

    const result = JSON.parse(response.text);
    return NextResponse.json({
      ok: true,
      configured: true,
      result,
    });
  } catch (err) {
    console.error("Crop recommendation API error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Failed to generate crop recommendations from Gemini.",
      },
      { status: 500 }
    );
  }
}
