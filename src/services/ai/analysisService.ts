import { callGemini } from "./geminiClient";
import { BASE_SYSTEM_PROMPT } from "./basePrompt";

export async function highlightAITells(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Analyze this text and highlight AI-style patterns.

Mark issues like:
* clichés
* idioms
* promotional tone
* filler phrases
* over-explained sentences
* overly perfect structure
* repeated sentence patterns
* reader-address phrases

Return the text with labels like:
[CLICHÉ] phrase
[FILLER] phrase
[PROMOTIONAL] phrase
[AI PATTERN] sentence

Do not rewrite the text. Only mark it.

Text:
${text}`
  });
}

export async function scanForIssues(text: string): Promise<string> {
  return callGemini({
    system: BASE_SYSTEM_PROMPT,
    prompt: `Task: Analyze this writing and list issues.
Focus on:
* clichés
* filler
* overly polished tone
* unnatural phrasing
* repetition
* lack of sentence variation

Return a short, clear list of problems.

Text:
${text}`
  });
}
