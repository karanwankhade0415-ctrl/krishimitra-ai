import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import { z } from "zod";
import { DEFAULT_GEMINI_MODEL, getGeminiClient } from "@/lib/ai/gemini";

const fertilizerSchema = z.object({
  crop: z.string().min(1),
  growthStage: z.string().min(1),
  soilType: z.string().min(1),
  soilPh: z.number().min(3.5).max(10).nullable().optional(),
  nitrogen: z.number().nullable().optional(),
  phosphorus: z.number().nullable().optional(),
  potassium: z.number().nullable().optional(),
  organicCarbon: z.number().nullable().optional(),
  reportBase64: z.string().max(12_000_000).nullable().optional(),
  reportMimeType: z
    .enum(["image/jpeg", "image/png", "image/webp", "application/pdf"])
    .nullable()
    .optional(),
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
    const parsed = fertilizerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid fertilizer advisor inputs." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const langRule =
      d.language === "hi"
        ? "Provide all strings in clear Hindi (Devanagari)."
        : "Provide all strings in clear English.";

    const prompt = `Provide an Indian agricultural nutrient and fertilizer advisory for:
- Crop: ${d.crop}
- Growth Stage: ${d.growthStage}
- Soil Type: ${d.soilType}
- Soil Test Values (if provided): pH=${d.soilPh ?? "Unknown"}, N=${
      d.nitrogen ?? "Unknown"
    } kg/ha, P=${d.phosphorus ?? "Unknown"} kg/ha, K=${
      d.potassium ?? "Unknown"
    } kg/ha, Organic Carbon=${d.organicCarbon ?? "Unknown"}%.
${
  d.reportBase64
    ? "An attached soil test report image/PDF is provided. Extract visible values from it first, and note if any values remain unreadable."
    : ""
}
${langRule}

STRICT SAFETY & ACCURACY RULES:
1. Do NOT invent arbitrary or unsupported chemical dosages when soil values are missing. When soil test data is incomplete, state that exact fertilizer quantities require a verified Soil Health Card (SHC) / ICAR state package of practices, and explain typical balanced nutrient principles for the selected crop and growth stage.
2. Highlight organic & bio-fertilizer options (FYM, vermicompost, Rhizobium/Azotobacter/PSB) alongside conventional NPK management.
3. Include clear split-application timing and safety precautions (avoid excessive urea, never mix incompatible fertilizers, store safely, wear gloves).`;

    const parts: Array<
      | { text: string }
      | { inlineData: { data: string; mimeType: string } }
    > = [{ text: prompt }];

    if (d.reportBase64 && d.reportMimeType) {
      parts.push({
        inlineData: {
          data: d.reportBase64,
          mimeType: d.reportMimeType,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents: [{ role: "user", parts }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            soilStatusSummary: { type: Type.STRING },
            deficiencyAnalysis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  nutrient: { type: Type.STRING },
                  status: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ["nutrient", "status", "explanation"],
              },
            },
            fertilizerRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  inputName: { type: Type.STRING },
                  purpose: { type: Type.STRING },
                  referenceGuidance: { type: Type.STRING },
                },
                required: ["inputName", "purpose", "referenceGuidance"],
              },
            },
            applicationGuidance: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            safetyPrecautions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            dataLimitationNote: { type: Type.STRING },
          },
          required: [
            "soilStatusSummary",
            "deficiencyAnalysis",
            "fertilizerRecommendations",
            "applicationGuidance",
            "safetyPrecautions",
            "dataLimitationNote",
          ],
        },
      },
    });

    if (!response.text) {
      return NextResponse.json(
        { ok: false, error: "Empty response from Gemini." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      result: JSON.parse(response.text),
    });
  } catch (err) {
    console.error("Fertilizer advisor API error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Failed to generate fertilizer guidance from Gemini.",
      },
      { status: 500 }
    );
  }
}
