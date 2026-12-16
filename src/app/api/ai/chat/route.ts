import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { DEFAULT_GEMINI_MODEL, getGeminiClient } from "@/lib/ai/gemini";

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      })
    )
    .min(1)
    .max(30),
  language: z.enum(["en", "hi", "hinglish"]).default("en"),
  farmContext: z
    .object({
      state: z.string().optional(),
      district: z.string().optional(),
      crops: z.array(z.string()).optional(),
    })
    .optional(),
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
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid chat request payload.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { messages, language, farmContext } = parsed.data;
    const langInstruction =
      language === "hi"
        ? "Respond in clear, farmer-friendly Hindi (Devanagari script). Keep technical terms simple and understandable."
        : language === "hinglish"
        ? "Respond in warm, natural conversational Hinglish (Hindi written in Latin script mixed with common English farming terms) as spoken by Indian farmers."
        : "Respond in clear, practical English suited to Indian agriculture.";

    const contextSummary = farmContext
      ? `Farmer Context — State: ${farmContext.state || "India"}, District: ${
          farmContext.district || "Unspecified"
        }, Active Crops: ${
          farmContext.crops?.length
            ? farmContext.crops.join(", ")
            : "Not specified"
        }.`
      : "";

    const systemInstruction = `You are KrishiMitra AI, an expert Indian agronomy assistant helping farmers with crops, soil health, balanced fertilizers, irrigation, pests, diseases, and government schemes.
${langInstruction}
${contextSummary}
Rules:
1. Prioritize Indian agro-climatic conditions, Kharif/Rabi/Zaid seasons, ICAR/KVK best practices, and Integrated Pest Management (IPM).
2. Provide practical step-by-step guidance using bullet points or numbered steps.
3. NEVER present uncertain diagnoses, yield estimates, or chemical dosages as guaranteed results. Always state uncertainty clearly when soil tests, field observations, or weather details are missing.
4. Include brief safety guidance before suggesting chemical pesticides or fertilizers, and remind farmers to verify exact local dosages with their Krishi Vigyan Kendra (KVK) or product label.`;

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 1400,
      },
    });

    const text = response.text?.trim();
    if (!text) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "The AI model returned an empty response. Please try rephrasing.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      reply: text,
      model: DEFAULT_GEMINI_MODEL,
    });
  } catch (err) {
    console.error("AI Chat error:", err);
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          "Failed to generate agricultural guidance from Gemini API. Check server logs or API quota.",
      },
      { status: 500 }
    );
  }
}
