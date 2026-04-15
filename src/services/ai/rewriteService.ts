import { callGemini } from "./geminiClient";
import { BASE_SYSTEM_PROMPT } from "./basePrompt";
import { buildToggleRules } from "./toggleEngine";

export async function rewriteNaturally(text: string, toggles: Record<string, boolean>): Promise<string> {
  const instructions = buildToggleRules(toggles);
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Rewrite this in plain, natural language.
${instructions}

* Keep all facts the same
* Use simple, direct wording
* Avoid clichés and metaphors
* Do not add personality or commentary
* Keep a natural rhythm (mix short and medium sentences)
* Do not sound like a content mill or blog

Make it feel like a real editor rewrote it quickly.

Text:
${text}`
  });
}

export async function stripAITone(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Edit this text to remove AI-style writing.
* Remove clichés and idioms
* Remove promotional or exaggerated tone
* Replace embellished phrases with plain ones
* Reduce unnecessary adjectives
* Break overly perfect sentence patterns
* Keep meaning the same

Do not rewrite creatively. Only normalize the text.

Text:
${text}`
  });
}

export async function simplifyLanguage(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Simplify this text.
* Replace complex words with simpler ones
* Shorten sentences where possible
* Keep meaning exactly the same
* Do not change tone beyond making it clearer

Keep it natural, not robotic.

Text:
${text}`
  });
}

export async function removeClichés(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Remove clichés, idioms, and overused phrases.
Replace them with plain, direct wording.

Do not change the structure more than necessary.
Keep the meaning intact.

Text:
${text}`
  });
}

export async function tightenWriting(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Tighten this writing.
* Remove unnecessary words
* Shorten sentences
* Cut filler phrases
* Keep only what is needed

Do not rewrite fully. Just make it leaner and cleaner.

Text:
${text}`
  });
}

export async function fixGrammarOnly(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Fix grammar, punctuation, and spelling only.
Do NOT change:
* wording
* tone
* sentence structure

Only correct mistakes.

Text:
${text}`
  });
}
