import { callGemini } from "./geminiClient";
import { BASE_SYSTEM_PROMPT } from "./basePrompt";
import { Type } from "@google/genai";

export async function generateFBCaption(text: string, mode: string, notes: string, includeFirstComment: boolean): Promise<{ publishing: any; facebook: any; riskier: any }> {
  const responseText = await callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `You are writing a Facebook caption for an entertainment or fanpage post.
Use plain, natural language. Sound like a real page admin, not an AI content tool.
Do not use clichés, reader bait, or exaggerated language.
Do not sound like a promo trailer.
Keep the tone grounded, readable, and slightly human.
Make it feel like someone posted it because they genuinely found the story worth sharing.

CRITICAL RULE: Always default to "Plain Mode"—the safest, least gimmicky version—unless the user explicitly asks for something punchier in the notes.

Caption rules:
* 3 to 6 short paragraphs max
* use natural sentence rhythm
* do not repeat the headline word-for-word
* do not sound like a trailer promo
* do not end with generic CTA spam
* allow one simple closing line if natural
* avoid hashtags unless explicitly requested
* avoid emojis by default unless explicitly requested
* avoid saying “link in comments” unless the user asks for that version
* do not over-explain the article

Mode: ${mode}
${notes ? `Additional Notes / Angle: ${notes}` : ''}

You must generate exactly 3 ranked options:
1. Best for publishing (safest, plainest, most grounded)
2. Best for Facebook (slightly more conversational but still clean)
3. Stronger but riskier (more tension/curiosity, but STILL avoiding banned clichés)

Return a JSON object with keys "publishing", "facebook", and "riskier".
Each should contain:
- caption: The Facebook caption.
${includeFirstComment ? '- firstComment: A short first comment line for the article link (default: "Read more here: [link]").' : ''}

Text:
${text}`,
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        publishing: {
          type: Type.OBJECT,
          properties: {
            caption: { type: Type.STRING, description: "Facebook caption" },
            ...(includeFirstComment ? { firstComment: { type: Type.STRING, description: "First comment hook" } } : {})
          },
          required: ["caption"]
        },
        facebook: {
          type: Type.OBJECT,
          properties: {
            caption: { type: Type.STRING, description: "Facebook caption" },
            ...(includeFirstComment ? { firstComment: { type: Type.STRING, description: "First comment hook" } } : {})
          },
          required: ["caption"]
        },
        riskier: {
          type: Type.OBJECT,
          properties: {
            caption: { type: Type.STRING, description: "Facebook caption" },
            ...(includeFirstComment ? { firstComment: { type: Type.STRING, description: "First comment hook" } } : {})
          },
          required: ["caption"]
        }
      },
      required: ["publishing", "facebook", "riskier"]
    }
  });

  try {
    return JSON.parse(responseText || '{}');
  } catch {
    return { 
      publishing: { caption: "Error generating caption" },
      facebook: { caption: "Error generating caption" },
      riskier: { caption: "Error generating caption" }
    };
  }
}
