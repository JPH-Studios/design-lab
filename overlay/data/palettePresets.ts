import type { BrandPalette } from "../types";

/**
 * Kit-default full-site themes — whole colour worlds, not single dark bands.
 *
 * Every theme in here is contrast-checked: Ink/Paper, Muted/Paper and
 * Accent/Paper all clear 4.5:1, so muted captions and accent links are legal
 * body text without further tuning. Line/Paper is intentionally low; hairlines
 * are decoration, and interactive borders should use Muted, not Line.
 *
 * `cliche` names the AI-default this theme sits next to. It is not a ban —
 * a pottery studio really does live in cream and terracotta. It is there so
 * picking one is a decision the Lab shows you making.
 *
 * There is deliberately NO global default here. `paper` is first in the array
 * for legacy reasons only; the starting theme comes from the industry preset
 * or the project config. See industryPresets.ts.
 */
export const DEFAULT_PALETTE_PRESETS: BrandPalette[] = [
  {
    id: "paper",
    label: "Papier",
    note: "Warm hell, blauer Akzent — neutral, unauffällig, sehr benutzt",
    tags: ["light", "warm", "neutral", "editorial", "product"],
    cliche:
      "Warm-helles Papier ist der häufigste Agentur-Default. Nimm es, wenn die Marke ruhig sein soll — nicht weil es erste Wahl im Array ist.",
    colors: [
      { name: "Paper", hex: "#f3f1eb" },
      { name: "Surface", hex: "#fbfaf6" },
      { name: "Ink", hex: "#171610" },
      { name: "Muted", hex: "#6f6c63" },
      { name: "Line", hex: "#d9d5c9" },
      { name: "Accent", hex: "#2438c8", note: "Sparse only" },
    ],
  },
  {
    id: "night",
    label: "Nacht",
    note: "Volle dunkle Site — warm, nicht SaaS-Black",
    tags: ["dark", "warm", "culture", "cinema", "editorial"],
    cliche:
      "Fast-Schwarz + warmer Akzent + Kontrast-Serif ist der Standard-Griff, sobald jemand „dunkel, edel, cinematic“ sagt. Erst verdienen: Signature-Element und eigene Töne.",
    colors: [
      { name: "Paper", hex: "#171610" },
      { name: "Surface", hex: "#22211c" },
      { name: "Ink", hex: "#f3f1eb" },
      { name: "Muted", hex: "#a8a49a" },
      { name: "Line", hex: "#3a3832" },
      { name: "Accent", hex: "#c4b896", note: "Warm accent on dark" },
    ],
  },
  {
    id: "sand",
    label: "Sand",
    note: "Creme + Terrakotta — Hospitality / Keramik / Food",
    tags: ["light", "warm", "hospitality", "food", "craft"],
    cliche:
      "Creme-Canvas + Serif + Terrakotta ist DER 2026er AI-Look. Nur nehmen, wenn die Marke wirklich aus diesem Material besteht — dann Töne aus echten Fotos ziehen statt aus diesem Preset.",
    colors: [
      { name: "Paper", hex: "#f5f0e8" },
      { name: "Surface", hex: "#faf7f2" },
      { name: "Ink", hex: "#2c2419" },
      { name: "Muted", hex: "#6e6353" },
      { name: "Line", hex: "#ddd4c4" },
      { name: "Accent", hex: "#a34825", note: "Terracotta, AA-fest" },
    ],
  },
  {
    id: "forest",
    label: "Wald",
    note: "Gedämpft grün — Culture / Local / Umwelt",
    tags: ["light", "cool", "culture", "local", "nature"],
    colors: [
      { name: "Paper", hex: "#eef0ea" },
      { name: "Surface", hex: "#f6f7f3" },
      { name: "Ink", hex: "#1a2118" },
      { name: "Muted", hex: "#5c6656" },
      { name: "Line", hex: "#c8cfc0" },
      { name: "Accent", hex: "#3d5c45", note: "Forest green" },
    ],
  },
  {
    id: "slate",
    label: "Schiefer",
    note: "Kühl dunkel — Tools / Ops (kein Purple)",
    tags: ["dark", "cool", "tools", "ops", "product"],
    colors: [
      { name: "Paper", hex: "#1c1f24" },
      { name: "Surface", hex: "#252930" },
      { name: "Ink", hex: "#e8eaed" },
      { name: "Muted", hex: "#9aa0a8" },
      { name: "Line", hex: "#3a4048" },
      { name: "Accent", hex: "#6b9eb8", note: "Cool steel blue" },
    ],
  },
  {
    id: "tinte",
    label: "Tinte",
    note: "Kühl hell, Marine-Ink, Oxblood-Akzent — Presse / Recherche / Civic",
    tags: ["light", "cool", "editorial", "press", "civic", "serious"],
    colors: [
      { name: "Paper", hex: "#eceff3" },
      { name: "Surface", hex: "#f6f8fa" },
      { name: "Ink", hex: "#0f1826" },
      { name: "Muted", hex: "#5a6675" },
      { name: "Line", hex: "#c9d1da" },
      { name: "Accent", hex: "#9c2a1c", note: "Oxblood — nur CTA und Marker" },
    ],
  },
  {
    id: "beton",
    label: "Beton",
    note: "Mittelton-Canvas statt hell/dunkel — Architektur / Studio / Industrie",
    tags: ["midtone", "neutral", "studio", "architecture", "industrial"],
    colors: [
      { name: "Paper", hex: "#c9c6bf" },
      { name: "Surface", hex: "#d6d3cc" },
      { name: "Ink", hex: "#1a1a16" },
      { name: "Muted", hex: "#4d4c45" },
      { name: "Line", hex: "#a9a69e" },
      { name: "Accent", hex: "#1f4b3f", note: "Tiefes Grün gegen den Grauton" },
    ],
  },
  {
    id: "eis",
    label: "Eis",
    note: "Kühl klinisch, Teal — Health / Labor / Data-Tools",
    tags: ["light", "cool", "health", "science", "tools", "clean"],
    colors: [
      { name: "Paper", hex: "#eef3f4" },
      { name: "Surface", hex: "#f7fafb" },
      { name: "Ink", hex: "#0d1b20" },
      { name: "Muted", hex: "#54666c" },
      { name: "Line", hex: "#c6d5d8" },
      { name: "Accent", hex: "#0d6b74", note: "Teal — nicht neon" },
    ],
  },
  {
    id: "ocker",
    label: "Ocker",
    note: "Satter Ocker-Canvas (kein Creme), tiefblauer Akzent — Markt / Handwerk / Food",
    tags: ["light", "warm", "saturated", "food", "craft", "market"],
    colors: [
      { name: "Paper", hex: "#e9dcbd" },
      { name: "Surface", hex: "#f2e9d2" },
      { name: "Ink", hex: "#221b0d" },
      { name: "Muted", hex: "#655736" },
      { name: "Line", hex: "#cfbf99" },
      { name: "Accent", hex: "#1e4a86", note: "Kalt gegen den warmen Grund" },
    ],
  },
  {
    id: "tann",
    label: "Tann",
    note: "Tiefgrünes Dunkel, Messing — Bar / Kino / Theater / Nacht-Kultur",
    tags: ["dark", "warm", "culture", "cinema", "hospitality", "night"],
    colors: [
      { name: "Paper", hex: "#0f1a14" },
      { name: "Surface", hex: "#17251c" },
      { name: "Ink", hex: "#eef0e6" },
      { name: "Muted", hex: "#93a394" },
      { name: "Line", hex: "#2a3b30" },
      { name: "Accent", hex: "#c68a3c", note: "Messing — sparsam" },
    ],
  },
  {
    id: "kupfer",
    label: "Kupfer-Nacht",
    note: "Fast-Schwarz + Kupfer — laut, für Produkt-Launch und Bühne",
    tags: ["dark", "warm", "product", "launch", "loud"],
    cliche:
      "Fast-Schwarz + warmer Metall-Akzent ist ein bekannter AI-Griff. Wenn du es nimmst: Signature-Element bauen, Akzent wirklich selten setzen, keine Kontrast-Serif als Standard-Headline.",
    colors: [
      { name: "Paper", hex: "#171310" },
      { name: "Surface", hex: "#221c18" },
      { name: "Ink", hex: "#f0e9e2" },
      { name: "Muted", hex: "#a2958a" },
      { name: "Line", hex: "#382e27" },
      { name: "Accent", hex: "#c2703f", note: "Kupfer — CTA und Fokus only" },
    ],
  },
  {
    id: "ton",
    label: "Ton",
    note: "Staubiges Rosé mit Salbei-Akzent — Retail / Beauty / Studio ohne Kitsch",
    tags: ["light", "warm", "retail", "beauty", "studio", "soft"],
    colors: [
      { name: "Paper", hex: "#efe6e2" },
      { name: "Surface", hex: "#f7f1ee" },
      { name: "Ink", hex: "#241a19" },
      { name: "Muted", hex: "#6d5b58" },
      { name: "Line", hex: "#d8c8c2" },
      { name: "Accent", hex: "#41603f", note: "Salbei gegen das Rosé" },
    ],
  },
];

export const KIT_PALETTE_IDS: ReadonlySet<string> = new Set(
  DEFAULT_PALETTE_PRESETS.map((p) => p.id)
);

/**
 * Project themes come first and are tagged `origin: "project"` so the Lab can
 * render them under their own heading instead of burying them in the kit list.
 * A project theme with the same id as a kit theme replaces it outright.
 */
export function mergePalettes(projectPalettes?: BrandPalette[]): BrandPalette[] {
  const kit = DEFAULT_PALETTE_PRESETS.map((p) => ({
    ...p,
    origin: "kit" as const,
  }));
  if (!projectPalettes?.length) return kit;
  const ids = new Set(projectPalettes.map((p) => p.id));
  return [
    ...projectPalettes.map((p) => ({ ...p, origin: "project" as const })),
    ...kit.filter((p) => !ids.has(p.id)),
  ];
}

export function findPalette(
  palettes: BrandPalette[],
  id?: string
): BrandPalette | undefined {
  return id ? palettes.find((p) => p.id === id) : undefined;
}
