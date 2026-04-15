export function buildToggleRules(toggles: Record<string, boolean>): string {
  let rules = "";
  if (toggles.plainLanguage) rules += "- Use plain language.\n";
  if (toggles.noHype) rules += "- Remove all hype and promotional tone.\n";
  if (toggles.noMetaphors) rules += "- Remove all metaphors.\n";
  if (toggles.noReaderAddress) rules += "- Do not address the reader directly.\n";
  if (toggles.keepSentenceVariation) rules += "- Maintain natural sentence variation.\n";
  if (toggles.preserveMeaning) rules += "- Strictly preserve original meaning.\n";
  if (toggles.keepImperfections) rules += "- Allow slight natural roughness/imperfections.\n";
  if (toggles.entertainmentNewsTone) rules += "- Use a grounded entertainment news tone.\n";
  if (toggles.fanpageSocialTone) rules += "- Use a natural fanpage social tone.\n";
  return rules;
}
