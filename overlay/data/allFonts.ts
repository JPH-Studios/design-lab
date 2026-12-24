import { mergeFontCatalog } from "./fontCatalog";
import { SEARCH_FONT_CATALOG } from "./searchFontCatalog";
import type { FontPairing } from "../types";

/** Project pairings, then the twelve kit pairings, then the search catalog. */
export function mergeAllFonts(projectPairings?: FontPairing[]): FontPairing[] {
  const base = mergeFontCatalog(projectPairings);
  const ids = new Set(base.map((p) => p.id));
  return [
    ...base,
    ...SEARCH_FONT_CATALOG.filter((p) => !ids.has(p.id)).map((p) => ({
      ...p,
      origin: "kit" as const,
    })),
  ];
}
