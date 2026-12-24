import { AI_WRITING_PATTERNS } from "../data/aiWritingPatterns";
import type { SlopHit, SlopScanResult } from "../types";

export function scanForSlop(text: string): SlopScanResult {
  const hits: SlopHit[] = [];
  if (!text) return { flagCount: 0, hits };

  for (const pattern of AI_WRITING_PATTERNS) {
    for (const detector of pattern.detectors) {
      try {
        const isLiteral =
          detector === "—" ||
          detector === "–" ||
          detector.startsWith("&");
        if (isLiteral) {
          if (text.includes(detector)) {
            hits.push({
              patternId: pattern.id,
              label: pattern.label,
              match: detector,
              source: pattern.sourceUrl,
            });
          }
          continue;
        }
        const re = new RegExp(detector, "gi");
        const found = text.match(re);
        if (found) {
          for (const m of found) {
            hits.push({
              patternId: pattern.id,
              label: pattern.label,
              match: m,
              source: pattern.sourceUrl,
            });
          }
        }
      } catch {
        // ignore bad regex
      }
    }
  }

  return { flagCount: hits.length, hits };
}

export function uniquePatternLabels(hits: SlopHit[]): string[] {
  return [...new Set(hits.map((h) => h.label))];
}
