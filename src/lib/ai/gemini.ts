import { GoogleGenAI } from "@google/genai";

export const DEFAULT_GEMINI_MODEL =
  process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";

const FALLBACK_MODELS = [
  DEFAULT_GEMINI_MODEL,
  "gemini-2.5-flash",
  "gemini-2.0-flash",
];

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

export function extractSafeGeminiError(err: unknown): string {
  const raw =
    err instanceof Error
      ? err.message
      : typeof err === "string"
      ? err
      : "Unknown Gemini error";

  const lower = raw.toLowerCase();
  if (lower.includes("api_key_invalid") || lower.includes("api key not valid")) {
    return "Invalid GEMINI_API_KEY. Ensure you used a Google AI Studio key (starts with AIza...), not an OpenAI key.";
  }
  if (lower.includes("429") || lower.includes("quota") || lower.includes("resource_exhausted")) {
    return "Gemini API rate limit or free-tier quota exceeded. Wait a minute or check quota in Google AI Studio.";
  }
  if (lower.includes("403") || lower.includes("permission")) {
    return "Gemini API permission denied. Check API key restrictions in Google AI Studio.";
  }
  if (lower.includes("404") || lower.includes("not found")) {
    return `Gemini model unavailable (${DEFAULT_GEMINI_MODEL}).`;
  }
  return raw.slice(0, 220);
}

type GenerateParams = Parameters<GoogleGenAI["models"]["generateContent"]>[0];

export async function generateWithGeminiFallback(
  ai: GoogleGenAI,
  params: Omit<GenerateParams, "model">
) {
  const uniqueModels = Array.from(new Set(FALLBACK_MODELS));
  let lastError: unknown;

  for (const model of uniqueModels) {
    try {
      const response = await ai.models.generateContent({
        ...params,
        model,
      });
      return { response, model };
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      const isModelIssue =
        msg.includes("404") ||
        msg.includes("not found") ||
        msg.includes("not supported");
      if (!isModelIssue) {
        throw err;
      }
    }
  }

  throw lastError;
}
