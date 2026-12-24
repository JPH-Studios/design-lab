import type { FontPairing } from "../types";

/**
 * Twelve pairings. Not a library — a research fundus.
 *
 * v3 shipped 26, and roughly half of them were the same idea: a calm serif
 * over a neutral sans. Instrument Serif + Source Sans, Fraunces + DM Sans,
 * Libre Baskerville + Source Sans, DM Serif + Manrope, Newsreader + Figtree —
 * swap any for any other and no visitor would notice. A catalog where half
 * the entries are interchangeable does not offer twenty-six choices, it
 * offers about eight plus noise, and the noise makes the real differences
 * harder to see. Playfair + Lato and Instrument Serif went for the additional
 * reason that both are now named AI-cliche stacks. Clash Display + General
 * Sans and Cabinet Grotesk + Satoshi went because those are the three most
 * downloaded Fontshare faces and are becoming the next defaults.
 *
 * What is left is chosen so that any two entries look like different brands:
 * eight Google pairings that preview immediately, four self-host entries
 * (Fontshare, Velvetyne, Collletttivo) that carry the most upside and the
 * most work.
 *
 * Avoid Inter / Roboto / system-ui as the brand voice.
 *
 * There is deliberately NO `recommended: true` in this kit catalog. A global
 * recommendation is exactly what made every site start on the same face.
 * The recommendation comes from the industry preset (industryPresets.ts) or
 * from `config.recommended.fontId` in the project's own designLabConfig.
 *
 * Every `why` states the hierarchy the pairing wants, because a pairing is
 * not only two names: Anton at body size and Anton at 8rem are different
 * decisions. Ship the size relationship, not just the families.
 *
 * `tags` drive preset matching. `selfHost: true` means the faces are not on
 * the Google CDN, so the Lab preview falls back to the stack's fallback until
 * the project ships the files — that is the price of the least-default option.
 */
export const DEFAULT_FONT_CATALOG: FontPairing[] = [
  {
    id: "bricolage-plex",
    label: "Utility modern",
    display: "Bricolage Grotesque",
    body: "IBM Plex Sans",
    displayStack: '"Bricolage Grotesque", "Segoe UI", sans-serif',
    bodyStack: '"IBM Plex Sans", "Segoe UI", sans-serif',
    googleFamilies: ["Bricolage Grotesque", "IBM Plex Sans"],
    why: "Hierarchie: Display nur 2–2.5x Body, Gewicht 600, dichte Skala. Bricolage hat Charakter, ohne in Inter zu kippen. Werkzeuge dürfen nach Arbeit aussehen — hier gewinnt Dichte vor Größe.",
    source: "Google Fonts",
    tags: ["tools", "ops", "technical", "utility"],
  },
  {
    id: "fragment-newsreader",
    label: "Editorial mono",
    display: "Newsreader",
    body: "Fragment Mono",
    displayStack: "Newsreader, Georgia, serif",
    bodyStack: '"Fragment Mono", ui-monospace, monospace',
    googleFamilies: ["Newsreader", "Fragment Mono"],
    why: "Hierarchie: Display 3–4x Body, Body klein (0.9rem) weil Mono breit baut. Serif erzählt, Mono trägt Daten und Chrome. Für Kultur und Tools, die Handarbeit zeigen wollen, nicht weiche SaaS-Rundung.",
    source: "Google Fonts",
    tags: ["culture", "tools", "mono", "craft"],
  },
  {
    id: "unbounded-geist",
    label: "Campaign loud",
    display: "Unbounded",
    body: "Geist",
    displayStack: 'Unbounded, "Segoe UI", sans-serif',
    bodyStack: 'Geist, "Segoe UI", sans-serif',
    googleFamilies: ["Unbounded", "Geist"],
    why: "Hierarchie: Display 5–8x Body, Gewicht 700+, Laufweite negativ. Nur für Kampagnen, die kurz leben. Als Dauerlösung ermüdet Unbounded nach dem zweiten Screen.",
    source: "Google Fonts (Geist is on the Google CDN since 2025)",
    tags: ["campaign", "loud", "launch"],
  },
  {
    id: "gloock-hanken",
    label: "Presse hart",
    display: "Gloock",
    body: "Hanken Grotesk",
    displayStack: "Gloock, Georgia, serif",
    bodyStack: '"Hanken Grotesk", "Segoe UI", sans-serif',
    googleFamilies: ["Gloock", "Hanken Grotesk"],
    why: "Hierarchie: Display 4–6x Body, Gewicht 400 — der Kontrast kommt aus der Form, nicht aus Fett. Hochkontrast-Didone als Headline, nüchterner Grotesk darunter. Liest wie Wochenzeitung, nicht wie Landing-Template.",
    source: "Google Fonts",
    tags: ["editorial", "press", "civic", "contrast", "serious"],
  },
  {
    id: "bigshoulders-public",
    label: "Plakat / Kino",
    display: "Big Shoulders Display",
    body: "Public Sans",
    displayStack: '"Big Shoulders Display", "Arial Narrow", sans-serif',
    bodyStack: '"Public Sans", "Segoe UI", sans-serif',
    googleFamilies: ["Big Shoulders Display", "Public Sans"],
    why: "Hierarchie: Display 6–10x Body, Gewicht 700, Zeilenabstand unter 1. Schmale Industrie-Headline wie ein gedrucktes Programm, dazu eine bewusst unauffällige Behörden-Sans. Für Spielpläne, Termine, Kino, Clubs.",
    source: "Google Fonts (Chicago public signage lineage)",
    tags: ["poster", "culture", "cinema", "events", "condensed", "loud"],
  },
  {
    id: "marcellus-alegreya",
    label: "Stein / Museum",
    display: "Marcellus",
    body: "Alegreya Sans",
    displayStack: "Marcellus, Georgia, serif",
    bodyStack: '"Alegreya Sans", "Segoe UI", sans-serif',
    googleFamilies: ["Marcellus", "Alegreya Sans"],
    why: "Hierarchie: Display 3–4x Body, Gewicht 400, leicht positiv gesperrt. Inschriften-Antiqua statt Kontrast-Serif: trägt Institution und Alter ohne Luxus-Kostüm. Museum, Archiv, Weingut, Kanzlei.",
    source: "Google Fonts",
    tags: ["culture", "institution", "museum", "heritage", "calm"],
  },
  {
    id: "instrumentsans-petrona",
    label: "Sans oben, Serif unten",
    display: "Instrument Sans",
    body: "Petrona",
    displayStack: '"Instrument Sans", "Segoe UI", sans-serif',
    bodyStack: "Petrona, Georgia, serif",
    googleFamilies: ["Instrument Sans", "Petrona"],
    why: "Hierarchie: Display nur 2–3x Body, Gewicht 500 — bewusst zurückhaltend. Dreht das AI-Muster um: sachliche Sans in der Headline, warme Text-Serif im Fließtext. Sofort weniger Template, gut für Service, Produkt und Beratung.",
    source: "Google Fonts",
    tags: ["service", "civic", "warm", "sans-display", "reading"],
  },
  {
    id: "gambetta-switzer",
    label: "Fontshare editorial",
    display: "Gambetta (Fontshare)",
    body: "Switzer (Fontshare)",
    displayStack: 'Gambetta, Georgia, serif',
    bodyStack: 'Switzer, "Segoe UI", sans-serif',
    why: "Hierarchie: Display 3.5–5x Body, Gewicht 400, negativ gesperrt. Gambetta hat eigene Kalligrafie-Reste im Buchstabenbild, Switzer ist eine neutrale Variable-Sans ohne Inter-Beigeschmack. Beides frei, beides self-host.",
    source: "Fontshare (Indian Type Foundry) — self-host",
    tags: ["editorial", "self-host", "distinctive", "research"],
    selfHost: true,
    foundryUrl: "https://www.fontshare.com/",
  },
  {
    id: "zodiak-supreme",
    label: "Fontshare Kontrast",
    display: "Zodiak (Fontshare)",
    body: "Supreme (Fontshare)",
    displayStack: 'Zodiak, Georgia, serif',
    bodyStack: 'Supreme, "Segoe UI", sans-serif',
    why: "Hierarchie: Display 5–7x Body, Gewicht 700, eng — die Dick-Dünn-Sprünge brauchen Größe, sonst matschen sie. Laut, aber nicht Playfair. Für Mode, Musik, Editorial mit Kante.",
    source: "Fontshare (Indian Type Foundry) — self-host",
    tags: ["fashion", "music", "contrast", "loud", "self-host", "research"],
    selfHost: true,
    foundryUrl: "https://www.fontshare.com/",
  },
  {
    id: "karrik-literata",
    label: "Velvetyne eigenwillig",
    display: "Karrik (Velvetyne)",
    body: "Literata",
    displayStack: 'Karrik, "Arial", sans-serif',
    bodyStack: "Literata, Georgia, serif",
    googleFamilies: ["Literata"],
    why: "Hierarchie: Display 4–6x Body, Gewicht 400. Karrik mischt absichtlich Buchstaben aus verschiedenen Quellen — die Unregelmäßigkeit ist das Gegenteil von generiert und braucht Größe, um als Absicht zu lesen. Literata hält das Lesen ruhig. Studio, Kollektiv, Festival.",
    source: "Velvetyne (libre) + Google Fonts — Karrik self-host",
    tags: ["studio", "collective", "festival", "weird", "self-host", "research"],
    selfHost: true,
    foundryUrl: "https://velvetyne.fr/fonts/karrik/",
  },
  {
    id: "schibsted-literata",
    label: "Institution",
    display: "Schibsted Grotesk",
    body: "Literata",
    displayStack: '"Schibsted Grotesk", "Segoe UI", sans-serif',
    bodyStack: "Literata, Georgia, serif",
    googleFamilies: ["Schibsted Grotesk", "Literata"],
    why: "Hierarchie: Display 2.5–3.5x Body, Gewicht 600, eng gesperrt. Schibsted Grotesk wurde für einen Medienkonzern gezeichnet und trägt Amtlichkeit ohne Behördengrau. Literata darunter macht lange Erklärtexte erträglich. Für Verein, Bildung, Verwaltung.",
    source: "Google Fonts",
    tags: ["civic", "institution", "service", "reading"],
  },
  {
    id: "apfel-faustina",
    label: "Collletttivo ruhig",
    display: "Apfel Grotezk (Collletttivo)",
    body: "Faustina",
    displayStack: '"Apfel Grotezk", "Segoe UI", sans-serif',
    bodyStack: "Faustina, Georgia, serif",
    googleFamilies: ["Faustina"],
    why: "Hierarchie: Display nur 2–2.5x Body, Gewicht 400 — bewusst leise. Apfel Grotezk ist rund und großzügig in der x-Höhe, freundlich ohne Kindergarten. Faustina hält Fließtext warm. Für Praxis, Therapie, alles wo Ruhe die Botschaft ist.",
    source: "Collletttivo (OFL, Luigi Gorlero) + Google Fonts — Apfel Grotezk self-host",
    tags: ["health", "calm", "soft", "self-host", "research"],
    selfHost: true,
    foundryUrl: "https://www.collletttivo.it/typefaces/apfel-grotezk",
  },
];

export const KIT_FONT_IDS: ReadonlySet<string> = new Set(
  DEFAULT_FONT_CATALOG.map((f) => f.id)
);

/**
 * Project pairings come first and are tagged `origin: "project"` so the Lab
 * can show them under their own heading. A project pairing with a kit id
 * replaces the kit one outright, so a site can redefine e.g. `instrument-source`
 * with different stacks without ending up with two cards.
 */
export function mergeFontCatalog(
  projectPairings?: FontPairing[]
): FontPairing[] {
  const kit = DEFAULT_FONT_CATALOG.map((p) => ({
    ...p,
    origin: "kit" as const,
  }));
  if (!projectPairings?.length) return kit;
  const ids = new Set(projectPairings.map((p) => p.id));
  return [
    ...projectPairings.map((p) => ({ ...p, origin: "project" as const })),
    ...kit.filter((p) => !ids.has(p.id)),
  ];
}
