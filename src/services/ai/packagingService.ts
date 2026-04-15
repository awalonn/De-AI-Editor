import { callGemini } from "./geminiClient";
import { BASE_SYSTEM_PROMPT } from "./basePrompt";
import { Type } from "@google/genai";

export async function generateArticlePackage(text: string, titleStyle: string, notes: string): Promise<{ publishing: any; facebook: any; riskier: any }> {
  const packageSchema = {
    type: Type.OBJECT,
    properties: {
      seoTitle: { type: Type.STRING },
      socialTitle: { type: Type.STRING },
      subtitle: { type: Type.STRING },
      slug: { type: Type.STRING },
      excerpt: { type: Type.STRING },
      imageAltText: { type: Type.STRING },
      mediaLibraryTitle: { type: Type.STRING },
      imageCaption: { type: Type.STRING },
      imageDescription: { type: Type.STRING }
    },
    required: ["seoTitle", "socialTitle", "subtitle", "slug", "excerpt"]
  };

  const responseText = await callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `You are packaging an entertainment/news article for publishing.
Write clean, grounded titles and metadata.
Avoid AI-style headline formulas, clichés, and promo language.
The result should feel like a real entertainment site package, not a content mill.

CRITICAL RULE: Always default to "Plain Mode"—the safest, least gimmicky version—unless the user explicitly asks for something punchier in the notes.

Rules for titles:
* plain, strong, readable
* no clickbait phrasing
* no “why it,” “hits different,” “you won’t believe,” “heartwarming,” etc.
* no generic AI headline structures
* keep titles grounded and publication-ready
* the SEO title can be slightly more keyword-friendly
* the social title can be slightly more emotional or tension-driven, but still clean

Rules for subtitle/dek:
* one sentence
* concrete
* no hype
* should add context or tension

Rules for slug:
* lowercase
* hyphenated
* clean and direct
* based on the main news hook
* avoid filler words where possible

Rules for excerpt:
* 1 to 2 sentences
* plain language
* summarize the real hook
* no generic teaser fluff

Title Style: ${titleStyle}
${notes ? `Packaging Notes: ${notes}` : ''}

You must generate exactly 3 ranked options for the package:
1. Best for publishing (safest, plainest, most grounded)
2. Best for Facebook (slightly more conversational/social but still clean)
3. Stronger but riskier (more tension/curiosity, but STILL avoiding banned clichés)

Return a JSON object with keys "publishing", "facebook", and "riskier".
Each should contain:
- seoTitle
- socialTitle
- subtitle
- slug
- excerpt
- imageAltText (optional)
- mediaLibraryTitle (optional)
- imageCaption (optional)
- imageDescription (optional)

Text:
${text}`,
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        publishing: packageSchema,
        facebook: packageSchema,
        riskier: packageSchema
      },
      required: ["publishing", "facebook", "riskier"]
    }
  });

  try {
    return JSON.parse(responseText || '{}');
  } catch {
    const errObj = { seoTitle: "Error", socialTitle: "Error", subtitle: "Error", slug: "error", excerpt: "Error" };
    return { publishing: errObj, facebook: errObj, riskier: errObj };
  }
}
