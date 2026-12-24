import type { FontPairing } from "../types";

/**
 * Extra pairings for search. The kit catalog stays the short list of twelve.
 * These come from ui-ux-pro-max typography.csv and from resources.md.
 * Inter and Roboto stay out of the brand face.
 */
export const SEARCH_FONT_CATALOG: FontPairing[] = [
  {
    id: "search-cormorant-libre",
    label: "Editorial classic",
    display: "Cormorant Garamond",
    body: "Libre Baskerville",
    displayStack: '"Cormorant Garamond", Georgia, serif',
    bodyStack: '"Libre Baskerville", Georgia, serif',
    googleFamilies: ["Cormorant Garamond", "Libre Baskerville"],
    why: "Zwei Serifen. Für lange Texte, nicht für eine Produktseite mit wenig Lesen.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["editorial", "lesen"],
  },
  {
    id: "search-bebas-source",
    label: "Bold statement",
    display: "Bebas Neue",
    body: "Source Sans 3",
    displayStack: '"Bebas Neue", "Arial Narrow", sans-serif',
    bodyStack: '"Source Sans 3", "Segoe UI", sans-serif',
    googleFamilies: ["Bebas Neue", "Source Sans 3"],
    why: "Bebas nur in der Headline. Source Sans trägt den Rest.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["plakat", "laut"],
  },
  {
    id: "search-syne-manrope",
    label: "Fashion forward",
    display: "Syne",
    body: "Manrope",
    displayStack: "Syne, sans-serif",
    bodyStack: "Manrope, sans-serif",
    googleFamilies: ["Syne", "Manrope"],
    why: "Syne hat eigene Formen. Manrope bleibt ruhig.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["mode", "studio"],
  },
  {
    id: "search-bodoni-public",
    label: "Magazine",
    display: "Libre Bodoni",
    body: "Public Sans",
    displayStack: '"Libre Bodoni", Georgia, serif',
    bodyStack: '"Public Sans", sans-serif',
    googleFamilies: ["Libre Bodoni", "Public Sans"],
    why: "Bodoni braucht Größe. Public Sans hält die UI.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["magazin", "presse"],
  },
  {
    id: "search-crimson-atkinson",
    label: "Academic readable",
    display: "Crimson Pro",
    body: "Atkinson Hyperlegible",
    displayStack: '"Crimson Pro", Georgia, serif',
    bodyStack: '"Atkinson Hyperlegible", sans-serif',
    googleFamilies: ["Crimson Pro", "Atkinson Hyperlegible"],
    why: "Crimson für die Überschrift. Atkinson für langes Lesen.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["lesen", "a11y"],
  },
  {
    id: "search-atkinson",
    label: "Accessibility first",
    display: "Atkinson Hyperlegible",
    body: "Atkinson Hyperlegible",
    displayStack: '"Atkinson Hyperlegible", sans-serif',
    bodyStack: '"Atkinson Hyperlegible", sans-serif',
    googleFamilies: ["Atkinson Hyperlegible"],
    why: "Eine Familie, gebaut für Lesbarkeit.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["a11y", "lesen"],
  },
  {
    id: "search-barlow",
    label: "Sports condensed",
    display: "Barlow Condensed",
    body: "Barlow",
    displayStack: '"Barlow Condensed", sans-serif',
    bodyStack: "Barlow, sans-serif",
    googleFamilies: ["Barlow Condensed", "Barlow"],
    why: "Schmale Headline, gleiche Familie im Text.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["sport", "plakat"],
  },
  {
    id: "search-bodoni-jost",
    label: "Luxury minimal",
    display: "Bodoni Moda",
    body: "Jost",
    displayStack: '"Bodoni Moda", Georgia, serif',
    bodyStack: "Jost, sans-serif",
    googleFamilies: ["Bodoni Moda", "Jost"],
    why: "Hoher Kontrast in der Headline. Jost bleibt geometrisch.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["luxus", "mode"],
  },
  {
    id: "search-lexend-source",
    label: "Corporate trust",
    display: "Lexend",
    body: "Source Sans 3",
    displayStack: "Lexend, sans-serif",
    bodyStack: '"Source Sans 3", sans-serif',
    googleFamilies: ["Lexend", "Source Sans 3"],
    why: "Lexend ist für Lesen gebaut. Gut für Amt und Gesundheit.",
    source: "ui-ux-pro-max · Google Fonts · OFL",
    tags: ["civic", "health"],
  },
  {
    id: "search-young-host",
    label: "Young / Host",
    display: "Young Serif",
    body: "Host Grotesk",
    displayStack: '"Young Serif", Georgia, serif',
    bodyStack: '"Host Grotesk", sans-serif',
    googleFamilies: ["Young Serif", "Host Grotesk"],
    why: "Young Serif ist weich ohne Instrument-Serif-Default. Host Grotesk trägt den Text.",
    source: "resources.md · Google Fonts · OFL",
    tags: ["warm", "studio"],
  },
  {
    id: "search-fraunces-newsreader",
    label: "Soft serif pair",
    display: "Fraunces",
    body: "Newsreader",
    displayStack: "Fraunces, Georgia, serif",
    bodyStack: "Newsreader, Georgia, serif",
    googleFamilies: ["Fraunces", "Newsreader"],
    why: "Zwei Textserifen. Nur wenn die Seite wirklich gelesen wird.",
    source: "Google Fonts · OFL",
    tags: ["editorial", "lesen"],
  },
  {
    id: "search-familjen-literata",
    label: "Familjen / Literata",
    display: "Familjen Grotesk",
    body: "Literata",
    displayStack: '"Familjen Grotesk", sans-serif',
    bodyStack: "Literata, Georgia, serif",
    googleFamilies: ["Familjen Grotesk", "Literata"],
    why: "Sachliche Sans oben, Literata im Fließtext.",
    source: "Google Fonts · OFL",
    tags: ["service", "lesen"],
  },
];

export function searchFonts(
  query: string,
  extra: FontPairing[] = []
): FontPairing[] {
  const seen = new Set<string>();
  const all = [...extra, ...SEARCH_FONT_CATALOG].filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
  const q = query.trim().toLowerCase();
  if (!q) return all;
  return all.filter((p) => {
    const hay = [p.id, p.label, p.display, p.body, p.why, p.source, ...(p.tags ?? [])]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
