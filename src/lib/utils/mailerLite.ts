export const hasMailerLiteFormMarkup = (content: string) =>
  /class=["'][^"']*\b(?:ml-embedded|ml-onclick-form)\b[^"']*["']/.test(content);
