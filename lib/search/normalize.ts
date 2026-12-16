/**
 * Normalize text for accent- and case-insensitive matching, so that
 * "rinon", "Riñón" and "RIÑON" all match. ñ is folded to n deliberately:
 * many people type Spanish without accents on English keyboards.
 */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(query: string): string[] {
  return normalize(query).split(" ").filter(Boolean);
}

/** True when every query token appears in the haystack. */
export function matchesAll(haystack: string, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const h = normalize(haystack);
  return tokens.every((tok) => h.includes(tok));
}

/**
 * Simple relevance score: matches in the title weigh more than matches in
 * the body; a title that starts with the query ranks highest.
 */
export function score(title: string, body: string, tokens: string[]): number {
  if (tokens.length === 0) return 0;
  const t = normalize(title);
  const b = normalize(body);
  let s = 0;
  for (const tok of tokens) {
    if (t.startsWith(tok)) s += 6;
    else if (t.split(" ").some((w) => w.startsWith(tok))) s += 4;
    else if (t.includes(tok)) s += 3;
    else if (b.includes(tok)) s += 1;
    else return 0;
  }
  return s;
}
