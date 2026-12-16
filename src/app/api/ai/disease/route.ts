import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import { z } from "zod";
import { DEFAULT_GEMINI_MODEL, getGeminiClient } from "@/lib/ai/gemini";

const diseaseSchema = z.object({
  imageBase64: z.string().min(50).max(12_000_000),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  cropHint: z.string().max(120).optional(),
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
    const parsed = diseaseSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please upload a valid JPG, PNG, or WebP leaf photo.",
        },
        { status: 400 }
      );
    }

    const { imageBase64, mimeType, cropHint, language } = parsed.data;
    const langRule =
      language === "hi"
        ? "Write all string field values in simple, clear Hindi (Devanagari)."
        : "Write all string field values in clear, farmer-friendly English.";

    const prompt = `Analyze this uploaded crop/leaf photo for possible plant diseases, nutrient deficiencies, or pest damage under Indian farming conditions.
${cropHint ? `Farmer states the crop may be: ${cropHint}.` : ""}
${langRule}

CRITICAL HONESTY & SAFETY RULES:
1. If the image is NOT a plant/leaf, is too blurry, dark, distant, or ambiguous to identify a disease reliably, set "isConfident": false, "confidenceScore": 0 (or low), and set "possibleDisease" to "Unable to confidently identify disease from this image" (or Hindi equivalent). NEVER invent or guess a confident diagnosis!
2. Even when symptoms are visible, frame identification as a visual possibility ("possibleDisease"), not a guaranteed lab confirmation.
3. Always provide practical preventive measures, safe IPM-first treatment guidance, and explicit safety warnings (gloves/mask PPE, avoid unverified chemical mixes, verify with local KVK/agronomist).`;

    const response = await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: imageBase64,
                mimeType,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isPlantLeaf: { type: Type.BOOLEAN },
            isConfident: { type: Type.BOOLEAN },
            confidenceScore: {
              type: Type.NUMBER,
              description: "0 to 100 visual match score; keep <= 40 if uncertain",
            },
            cropIdentified: { type: Type.STRING },
            possibleDisease: { type: Type.STRING },
            visibleSymptoms: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            preventiveMeasures: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            treatmentGuidance: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            safetyWarnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            uncertaintyNote: { type: Type.STRING },
          },
          required: [
            "isPlantLeaf",
            "isConfident",
            "confidenceScore",
            "cropIdentified",
            "possibleDisease",
            "visibleSymptoms",
            "preventiveMeasures",
            "treatmentGuidance",
            "safetyWarnings",
            "uncertaintyNote",
          ],
        },
      },
    });

    if (!response.text) {
      return NextResponse.json(
        { ok: false, error: "Empty response from Gemini Vision." },
        { status: 502 }
      );
    }

    const analysis = JSON.parse(response.text);
    return NextResponse.json({
      ok: true,
      configured: true,
      analysis,
    });
  } catch (err) {
    console.error("Disease detection API error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          "Failed to analyze image with Gemini Vision. Please verify API key & image size.",
      },
      { status: 500 }
    );
  }
}
