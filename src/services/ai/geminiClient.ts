import { GoogleGenAI, Schema } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

interface CallGeminiParams {
  system: string;
  prompt: string;
  responseSchema?: Schema;
}

export async function callGemini({ system, prompt, responseSchema }: CallGeminiParams): Promise<string> {
  const config: any = {};
  if (responseSchema) {
    config.responseMimeType = "application/json";
    config.responseSchema = responseSchema;
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `${system}\n\n${prompt}`,
    config: Object.keys(config).length > 0 ? config : undefined
  });

  return response.text || '';
}
