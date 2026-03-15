/**
 * Splits text into sentences, handling German abbreviations correctly.
 *
 * Must not split on: vgl., z.B., d.h., S., Prof., Dr., et al.,
 * Nr., Abs., Art., ebd., f., ff., Abb., Tab., Kap., Bd., Hrsg., bzw., ca., etc.
 */

const ABBREVIATIONS = new Set([
  "vgl",
  "z.b",
  "d.h",
  "z.t",
  "u.a",
  "o.ä",
  "s",
  "prof",
  "dr",
  "nr",
  "abs",
  "art",
  "ebd",
  "f",
  "ff",
  "abb",
  "tab",
  "kap",
  "bd",
  "hrsg",
  "bzw",
  "ca",
  "etc",
  "evtl",
  "ggf",
  "inkl",
  "max",
  "min",
  "sog",
  "u.u",
  "v.a",
  "i.d.r",
  "et al",
  "bspw",
  "allg",
  "bzgl",
  "ggü",
  "gem",
  "lt",
  "tel",
  "orig",
  "engl",
  "frz",
  "lat",
]);

function isAbbreviationDot(text: string, dotIndex: number): boolean {
  let start = dotIndex - 1;
  while (start >= 0 && /[a-zA-ZäöüÄÖÜß.]/.test(text[start])) {
    start--;
  }
  const word = text.substring(start + 1, dotIndex).toLowerCase();

  const normalized = word.replace(/\./g, "");
  if (ABBREVIATIONS.has(normalized) || ABBREVIATIONS.has(word)) {
    return true;
  }

  if (word.length === 1 && /[A-Z]/.test(text[dotIndex - 1])) {
    return true;
  }

  if (/^\d+$/.test(word)) {
    return true;
  }

  return false;
}

/**
 * Split text into completed sentences.
 * Only returns sentences ending with proper punctuation (. ? !).
 */
export function splitSentences(text: string): string[] {
  if (!text || !text.trim()) return [];

  const sentences: string[] = [];
  let current = "";

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    current += char;

    if (char === "." || char === "?" || char === "!") {
      if (char === "." && isAbbreviationDot(text, i)) {
        continue;
      }

      if (char === "." && i + 1 < text.length && text[i + 1] === ".") {
        continue;
      }

      if (i + 1 < text.length && text[i + 1] === '"') {
        current += text[i + 1];
        i++;
      }

      if (i + 1 < text.length && text[i + 1] === ")") {
        current += text[i + 1];
        i++;
      }

      const trimmed = current.trim();
      if (trimmed.length > 10) {
        sentences.push(trimmed);
      }
      current = "";
    }
  }

  return sentences;
}
