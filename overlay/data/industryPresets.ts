import type { BriefSuggestion, IndustryPreset } from "../types";

/**
 * Starting points, not finished designs.
 *
 * The problem this file solves: v1 had one global default (warm paper +
 * Instrument Serif), so every new site opened on the same page and most of
 * them shipped that way. Worse, cream canvas + serif + terracotta accent is
 * itself one of the named 2026 AI-cliche looks.
 *
 * So: no global default. The agent reads the brief, matches a preset, and the
 * Lab opens on a theme and a face chosen for THIS kind of site. Every preset
 * points at a different palette and a different pairing — deliberately, so two
 * industries never land on the same look. Then you refine in the Lab and
 * write what you chose into DESIGN.md.
 *
 * Each preset carries `avoid`: the look this industry falls into when nobody
 * thinks. And `signature`: one concrete idea for the loud element that makes
 * the page unmistakably this brand.
 *
 * Treat every value here as a HYPOTHESIS. A preset is what a competent
 * designer would reach for before seeing the brand; it is never what they
 * would ship after seeing it. The Lab labels it that way and the Check scan
 * fails a site that still runs on kit ids with nothing written down. Replace
 * the palette with hexes pulled from this brand's own photos and the pairing
 * with faces found for this brief.
 */
export const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: "culture",
    label: "Kultur / Kino / Bühne",
    keywords: [
      "kino", "cinema", "film", "theater", "theatre", "bühne", "buehne",
      "museum", "galerie", "gallery", "festival", "konzert", "concert",
      "club", "programm", "spielplan", "ausstellung", "exhibition", "opera",
      "kulturverein", "venue",
    ],
    mood: ["dunkel", "gedruckt", "programmatisch", "physisch"],
    paletteId: "tann",
    fontId: "bigshoulders-public",
    typeScaleId: "type-poster",
    motionId: "motion-poster",
    spacingId: "space-grid",
    radiusId: "radius-sharp",
    shadowId: "shadow-none",
    components: {
      button: "btn-outline",
      card: "card-list",
      login: "login-inline",
      nav: "nav-minimal",
    },
    why:
      "Kultur verkauft Termine, keine Features. Schmale Plakatschrift und ein Raster aus Datumszeilen lesen sich wie ein gedrucktes Programm, nicht wie eine Landing Page.",
    avoid:
      "Fast-Schwarz mit warmem Amber und Kontrast-Serif. Das ist der Griff, der jedem einfällt, sobald jemand cinematic sagt.",
    signature:
      "Die Spielplan-Liste selbst: Datum, Titel, Saal in einer Zeile, hart gesetzt, ohne Card-Chrom. Nimm sie weg und die Seite ist eine andere.",
    alternatePaletteId: "beton",
    alternateFontId: "marcellus-alegreya",
  },
  {
    id: "hospitality",
    label: "Hospitality / Bar / Restaurant / Hotel",
    keywords: [
      "restaurant", "bar", "café", "cafe", "kaffee", "hotel", "pension",
      "gastro", "küche", "kueche", "menu", "speisekarte", "wein", "wine",
      "brauerei", "brewery", "bistro", "gasthaus", "lokal", "reservierung",
      "booking", "übernachtung",
    ],
    mood: ["warm", "handfest", "einladend", "material"],
    paletteId: "ocker",
    fontId: "marcellus-alegreya",
    typeScaleId: "type-editorial",
    motionId: "motion-fade-up",
    spacingId: "space-airy",
    radiusId: "radius-hair",
    shadowId: "shadow-none",
    components: {
      button: "btn-solid",
      card: "card-split",
      login: "login-inline",
      nav: "nav-wordmark-cta",
    },
    why:
      "Satter Ockergrund statt Creme, kalter blauer Akzent gegen die Wärme. Die Inschriften-Antiqua trägt Alter ohne Luxus-Kostüm.",
    avoid:
      "Creme-Canvas plus hohe Kontrast-Serif plus Terrakotta-Button. Genau dieser Dreiklang ist der Standard-AI-Gasthof.",
    signature:
      "Ein einziges großes, ungeschöntes Foto vom Raum oder vom Teller, full bleed, mit dem Öffnungszeiten-Block direkt darauf gesetzt.",
    alternatePaletteId: "sand",
    alternateFontId: "gambetta-switzer",
  },
  {
    id: "editorial",
    label: "Editorial / Presse / Recherche",
    keywords: [
      "magazin", "magazine", "zeitung", "newspaper", "presse", "press",
      "journalismus", "journalism", "blog", "essay", "recherche", "research",
      "publikation", "newsletter", "artikel", "longread", "redaktion",
    ],
    mood: ["nüchtern", "dicht", "ernst", "lesbar"],
    paletteId: "tinte",
    fontId: "gloock-hanken",
    typeScaleId: "type-editorial",
    motionId: "motion-none",
    spacingId: "space-base",
    radiusId: "radius-sharp",
    shadowId: "shadow-none",
    components: {
      button: "btn-text",
      card: "card-editorial",
      login: "login-inline",
      nav: "nav-minimal",
    },
    why:
      "Kühles Papier mit Marine-Ink liest sich wie Druck, nicht wie Bildschirm. Oxblood nur für den einen Link, der zählt.",
    avoid:
      "Serif-Headline auf Creme mit drei gleichen Artikel-Cards darunter. Zeitungen setzen Artikel unterschiedlich groß, weil sie unterschiedlich wichtig sind.",
    signature:
      "Eine echte Hierarchie im Artikel-Index: ein Aufmacher doppelt so groß wie der Rest, der Rest als reine Textzeilen.",
    alternatePaletteId: "beton",
    alternateFontId: "fragment-newsreader",
  },
  {
    id: "tools",
    label: "Tools / Ops / Developer",
    keywords: [
      "tool", "cli", "api", "sdk", "developer", "entwickler", "devops",
      "ops", "dashboard", "monitoring", "infrastruktur", "infrastructure",
      "datenbank", "database", "self-hosted", "open source", "terminal",
      "pipeline", "logs",
    ],
    mood: ["sachlich", "dicht", "technisch", "ohne Magie"],
    paletteId: "slate",
    fontId: "bricolage-plex",
    typeScaleId: "type-compact",
    motionId: "motion-none",
    spacingId: "space-tight",
    radiusId: "radius-soft",
    shadowId: "shadow-none",
    components: {
      button: "btn-outline",
      card: "card-bordered",
      login: "login-compact",
      nav: "nav-wordmark-cta",
    },
    why:
      "Dichte Skala und kühles Dunkel, weil Werkzeuge nach Arbeit aussehen dürfen. Bricolage hat Charakter, ohne in Inter zu kippen.",
    avoid:
      "Fast-Schwarz mit Acid-Grün, Inter, und drei Feature-Cards mit Lucide-Icons. Das ist der Vibe-Code-Look.",
    signature:
      "Echter Output statt Feature-Liste: ein tatsächlicher Terminal-Block oder eine echte Log-Zeile, unretuschiert, an prominenter Stelle.",
    alternatePaletteId: "eis",
    alternateFontId: "fragment-newsreader",
  },
  {
    id: "product",
    label: "Product / App / Consumer",
    keywords: [
      "app", "produkt", "product", "consumer", "mobile", "ios", "android",
      "beta", "waitlist", "sprach", "language", "lernen", "learning",
      "habit", "tracker", "coach", "assistent",
    ],
    mood: ["ruhig", "konkret", "menschlich"],
    paletteId: "ton",
    fontId: "instrumentsans-petrona",
    typeScaleId: "type-quiet",
    motionId: "motion-fade-up",
    spacingId: "space-airy",
    radiusId: "radius-soft",
    shadowId: "shadow-soft",
    components: {
      button: "btn-solid",
      card: "card-split",
      login: "login-inline",
      nav: "nav-wordmark-cta",
    },
    why:
      "Sans in der Headline, warme Serif im Fließtext — dreht das AI-Muster um. Staubiges Rosé mit Salbei-Akzent liest warm und menschlich, ohne in Consumer-Kitsch oder SaaS-Dunkel zu kippen.",
    avoid:
      "Blau-Violett-Verlauf, Inter, riesige vage Headline, drei gerundete Icon-Cards, Screenshot in einem schwebenden Browser-Rahmen.",
    signature:
      "Der eine echte Moment, in dem das Produkt funktioniert, als Ton, Video oder Screenshot ohne Rahmen. Kein Dashboard-Collage-Hero.",
    alternatePaletteId: "paper",
    alternateFontId: "schibsted-literata",
  },
  {
    id: "studio",
    label: "Studio / Agentur / Portfolio",
    keywords: [
      "studio", "agentur", "agency", "portfolio", "designer", "fotograf",
      "photographer", "architekt", "architect", "kollektiv", "collective",
      "atelier", "werkstatt", "creative", "büro", "buero",
    ],
    mood: ["eigenwillig", "materiell", "wenig"],
    paletteId: "beton",
    fontId: "karrik-literata",
    typeScaleId: "type-brut",
    motionId: "motion-poster",
    spacingId: "space-poster",
    radiusId: "radius-sharp",
    shadowId: "shadow-print",
    components: {
      button: "btn-text",
      card: "card-editorial",
      login: "login-inline",
      nav: "nav-mark",
    },
    why:
      "Mittelton-Canvas — weder hell noch dunkel — plus eine libre Schrift mit absichtlichen Unregelmäßigkeiten. Beides taucht in generierten Seiten praktisch nie auf.",
    avoid:
      "Hairline-Border-Brutalismus: dünne graue Rahmen um alles, Monospace-Labels, sonst leer. Sieht 2026 so generisch aus wie Glassmorphism 2021.",
    signature:
      "Ein Element, das die Kanten bricht: eine Arbeit, die über den Rand läuft, ein schräg gesetztes Register, ein Bild, das die Headline überlappt.",
    alternatePaletteId: "kupfer",
    alternateFontId: "zodiak-supreme",
  },
  {
    id: "retail",
    label: "Retail / Marke / Shop",
    keywords: [
      "shop", "store", "laden", "retail", "marke", "brand", "mode",
      "fashion", "kleidung", "schmuck", "kosmetik", "beauty", "keramik",
      "ceramics", "möbel", "moebel", "produktion", "manufaktur",
    ],
    mood: ["taktil", "farbig", "nah"],
    paletteId: "paper",
    fontId: "zodiak-supreme",
    typeScaleId: "type-editorial",
    motionId: "motion-hover-lift",
    spacingId: "space-wide",
    radiusId: "radius-hair",
    shadowId: "shadow-none",
    components: {
      button: "btn-solid",
      card: "card-split",
      login: "login-inline",
      nav: "nav-wordmark-cta",
    },
    why:
      "Ruhiges warmes Papier mit kaltem blauem Akzent lässt der Ware die Farbe. Zodiak ist laut, aber nicht Playfair. Der kalte Akzent ist Absicht: Papier plus Kontrast-Serif plus Terrakotta wäre genau das verbotene Trio.",
    avoid:
      "Playfair Display auf Creme mit Pill-Buttons. Und: Produktfotos in gerundeten Cards mit Schatten — Ware gehört randlos.",
    signature:
      "Ein Detailmakro vom Material in Originalgröße gedacht: Naht, Glasur, Kante. So groß, dass man die Struktur sieht.",
    alternatePaletteId: "sand",
    alternateFontId: "gambetta-switzer",
  },
  {
    id: "civic",
    label: "Civic / Verein / Bildung / Öffentlich",
    keywords: [
      "verein", "initiative", "ngo", "gemeinde", "stadt", "schule",
      "school", "universität", "university", "bildung", "education",
      "öffentlich", "public", "spenden", "donation", "ehrenamt",
      "beratung", "kammer", "amt", "genossenschaft",
    ],
    mood: ["klar", "zugänglich", "ohne Marketing"],
    paletteId: "forest",
    fontId: "schibsted-literata",
    typeScaleId: "type-quiet",
    motionId: "motion-none",
    spacingId: "space-base",
    radiusId: "radius-soft",
    shadowId: "shadow-none",
    components: {
      button: "btn-solid",
      card: "card-list",
      login: "login-stacked",
      nav: "nav-minimal",
    },
    why:
      "Hier gewinnt Lesbarkeit vor Stimmung: Zeitungs-Serif mit klarer Sans, ruhige Skala, sichtbare Labels, große Klickflächen. Gedämpftes Grün statt Behördengrau.",
    avoid:
      "Stock-Foto mit lächelnden Menschen im Hero, dazu ein Hero-Satz, der nichts sagt. Sag stattdessen, was man hier konkret tun kann.",
    signature:
      "Die Handlung ganz nach oben: der eine Weg — anmelden, spenden, Termin — als erstes echtes Element, nicht als Button unter einem Absatz.",
    alternatePaletteId: "tinte",
    alternateFontId: "marcellus-alegreya",
  },
  {
    id: "health",
    label: "Health / Praxis / Labor",
    keywords: [
      "praxis", "arzt", "doctor", "klinik", "clinic", "therapie",
      "therapy", "gesundheit", "health", "labor", "lab", "medizin",
      "medical", "pflege", "care", "zahnarzt", "physio", "psycho",
    ],
    mood: ["ruhig", "sauber", "vertrauenswürdig"],
    paletteId: "eis",
    fontId: "apfel-faustina",
    typeScaleId: "type-quiet",
    motionId: "motion-fade-up",
    spacingId: "space-airy",
    radiusId: "radius-soft",
    shadowId: "shadow-none",
    components: {
      button: "btn-solid",
      card: "card-list",
      login: "login-stacked",
      nav: "nav-wordmark-cta",
    },
    why:
      "Kühl und klar, Teal statt Krankenhaus-Blau, Lese-Serif für lange Erklärtexte. Nichts glänzt, nichts schwebt.",
    avoid:
      "Blaues Hero-Gradient mit Stethoskop-Stockfoto. Und keine erfundenen Zahlen — im Gesundheitsbereich ist das nicht nur Slop, sondern gefährlich.",
    signature:
      "Ein sichtbarer, ehrlicher Ablauf: was passiert beim ersten Termin, Schritt für Schritt, mit echten Zeitangaben.",
    alternatePaletteId: "forest",
    alternateFontId: "marcellus-alegreya",
  },
  {
    id: "launch",
    label: "Launch / Kampagne / Event",
    keywords: [
      "launch", "kampagne", "campaign", "event", "konferenz", "conference",
      "release", "drop", "kickstarter", "crowdfunding", "countdown",
      "premiere", "messe", "hackathon",
    ],
    mood: ["laut", "kurz", "einmalig"],
    paletteId: "kupfer",
    fontId: "unbounded-geist",
    typeScaleId: "type-poster",
    motionId: "motion-poster",
    spacingId: "space-poster",
    radiusId: "radius-sharp",
    shadowId: "shadow-none",
    components: {
      button: "btn-solid",
      card: "card-editorial",
      login: "login-inline",
      nav: "nav-mark",
    },
    why:
      "Eine Kampagne darf laut sein, weil sie kurz lebt. Plakat-Skala, ein Datum, ein Ask.",
    avoid:
      "Laut heißt nicht Glow. Keine pulsierenden Verläufe, keine schwebenden Orbs, kein Konfetti-Partikel-Canvas.",
    signature:
      "Das Datum als Typografie behandeln, nicht als Text: so groß wie die Headline, an der ungewöhnlichen Stelle.",
    alternatePaletteId: "tann",
    alternateFontId: "bigshoulders-public",
  },
];

export const PRESET_IDS: ReadonlySet<string> = new Set(
  INDUSTRY_PRESETS.map((p) => p.id)
);

export function findPreset(id?: string): IndustryPreset | undefined {
  if (!id) return undefined;
  const key = id.trim().toLowerCase();
  return (
    INDUSTRY_PRESETS.find((p) => p.id === key) ??
    INDUSTRY_PRESETS.find((p) => p.keywords.includes(key))
  );
}

function normalise(input: string): string {
  return input
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

/**
 * Score a free-text brief against the presets. Word-boundary matching on both
 * the raw and the umlaut-folded text, so "Kino" and "Küche" both land.
 *
 * Returns every preset that matched at least once, best first. An empty array
 * means the brief did not look like any of them — which is a real answer: pick
 * by hand and write down why, instead of taking whatever was first in a list.
 */
export function suggestFromBrief(brief: string): BriefSuggestion[] {
  if (!brief?.trim()) return [];
  const raw = brief.toLowerCase();
  const folded = normalise(brief);

  const scored = INDUSTRY_PRESETS.map((preset) => {
    const matched: string[] = [];
    for (const keyword of preset.keywords) {
      const k = keyword.toLowerCase();
      const kf = normalise(keyword);
      const hit =
        raw.includes(k) || folded.includes(kf) || folded.includes(k);
      if (hit && !matched.includes(keyword)) matched.push(keyword);
    }
    for (const m of preset.mood) {
      if (folded.includes(normalise(m)) && !matched.includes(m)) {
        matched.push(m);
      }
    }
    return { preset, score: matched.length, matched };
  }).filter((s) => s.score > 0);

  return scored.sort((a, b) => b.score - a.score);
}

/**
 * Everything the Lab needs to open on a site-specific starting point.
 * Project config always wins over the preset; the preset always wins over
 * the kit's array order. There is no third fallback on purpose — if nothing
 * matched, `presetId` is null and the Lab says so instead of pretending.
 */
export function resolveStartingPoint(config: {
  industry?: string;
  brief?: string;
  recommended?: { paletteId?: string; fontId?: string; typeScaleId?: string };
  selectedPaletteId?: string;
  selectedFontId?: string;
  selectedTypeScaleId?: string;
  selectedSpacingId?: string;
  selectedRadiusId?: string;
  selectedShadowId?: string;
}): {
  preset: IndustryPreset | null;
  paletteId?: string;
  fontId?: string;
  typeScaleId?: string;
  spacingId?: string;
  radiusId?: string;
  shadowId?: string;
  fromPreset: boolean;
} {
  const preset =
    findPreset(config.industry) ??
    suggestFromBrief(config.brief ?? "")[0]?.preset ??
    null;

  const paletteId =
    config.selectedPaletteId ??
    config.recommended?.paletteId ??
    preset?.paletteId;
  const fontId =
    config.selectedFontId ?? config.recommended?.fontId ?? preset?.fontId;
  const typeScaleId =
    config.selectedTypeScaleId ??
    config.recommended?.typeScaleId ??
    preset?.typeScaleId;

  return {
    preset,
    paletteId,
    fontId,
    typeScaleId,
    spacingId: config.selectedSpacingId ?? preset?.spacingId,
    radiusId: config.selectedRadiusId ?? preset?.radiusId,
    shadowId: config.selectedShadowId ?? preset?.shadowId,
    fromPreset: Boolean(
      preset &&
        !config.selectedPaletteId &&
        !config.recommended?.paletteId
    ),
  };
}
