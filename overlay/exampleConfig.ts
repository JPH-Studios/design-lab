import type { DesignLabConfig } from "./types";
import {
  ALL_COMPONENT_VARIANTS,
  DEFAULT_RADII,
  DEFAULT_SHADOWS,
  DEFAULT_SPACING,
  DEFAULT_TYPE_SCALES,
} from "./data/componentPresets";
import { DEFAULT_MOTION_PRESETS } from "./data/motionPresets";
import { COPY_PRINCIPLES, DEFAULT_BANNED_WORDS } from "./data/copyPrinciples";

/**
 * The reference config: a project that brings its OWN colour world and its
 * OWN pairings instead of shopping from the kit.
 *
 * Read the shape, not the values. Every hex and every face here was chosen for
 * one fictional cellar cinema in Vienna. Copy the structure into your project
 * as `designLabConfig.ts` and replace all of it.
 *
 * Note what is NOT imported: `DEFAULT_PALETTE_PRESETS` and
 * `DEFAULT_FONT_CATALOG`. The kit catalogs still show up in the Lab — the merge
 * adds them under a "Kit-Katalog" heading — but this site's own options come
 * first and carry the recommendation. That is the whole difference between v1
 * and v2: the kit is a fallback, not the starting point.
 */
export const exampleDesignLabConfig: DesignLabConfig = {
  projectName: "KELLER 19",
  routeLabel: "/",

  // --- Where the design comes from ----------------------------------------
  brief:
    "Kellerkino in Wien. 40 Plätze im Gewölbe, ein Programm pro Woche, Filme auf 16mm und digital. Verkauft Termine, keine Features.",
  industry: "culture",
  mood: ["kalt", "gedruckt", "unterirdisch", "handgemacht"],
  brandPremise:
    "Gewölbe. Der Raum ist ein Keller, kein Saal — niedrig, kalkweiß, hallig. Jede Entscheidung auf der Seite kommt aus dieser einen Tatsache: der mittelhelle Kalkton, die harten Kanten, die Liste statt der Cards.",
  signatureElement:
    "Der Spielplan als durchgehende Tabelle über die volle Breite: Datum, Titel, Format, Uhrzeit in einer Zeile, ohne Rahmen, ohne Card. Nimm sie weg und die Seite ist eine andere Seite.",

  recommended: {
    paletteId: "kalk",
    fontId: "k19-anton-petrona",
    typeScaleId: "type-poster",
    motionId: "motion-poster",
    why:
      "Kalk und Signalrot sind aus Fotos vom Gewölbe gezogen, nicht aus einem Preset. Anton in Plakatgröße, weil das Programm draußen als Aushang klebt und drinnen als Seite läuft.",
  },

  references: [
    {
      title: "Fonts In Use — Kino- und Festivalprogramme",
      url: "https://fontsinuse.com/",
      borrow: "Wie gedruckte Spielpläne Datum und Titel setzen — nicht deren Farben",
    },
    {
      title: "Minimal Gallery",
      url: "https://minimal.gallery/",
      borrow: "Wie weit man Elemente auseinanderziehen kann, bevor es leer wirkt",
    },
    {
      title: "Eigene Fotos vom Gewölbe",
      borrow: "Die sechs Töne der Palette stammen direkt aus diesen Bildern",
    },
  ],

  // --- This site's own colour world ---------------------------------------
  palettes: [
    {
      id: "kalk",
      label: "Kalk",
      note: "Mittelton aus der gekalkten Gewölbewand, Signalrot vom Vorhang",
      tags: ["midtone", "culture", "cinema"],
      colors: [
        { name: "Paper", hex: "#d8d2c6" },
        { name: "Surface", hex: "#e5e0d6" },
        { name: "Ink", hex: "#17130f" },
        { name: "Muted", hex: "#4e483d" },
        { name: "Line", hex: "#b6afa0" },
        { name: "Accent", hex: "#8c1f18", note: "Nur Vorstellung ausverkauft + CTA" },
      ],
    },
    {
      id: "keller-nacht",
      label: "Keller nachts",
      note: "Für Spätvorstellungs-Seiten und den Newsletter-Footer",
      tags: ["dark", "culture", "cinema"],
      colors: [
        { name: "Paper", hex: "#12100f" },
        { name: "Surface", hex: "#1c1917" },
        { name: "Ink", hex: "#e9e2d6" },
        { name: "Muted", hex: "#9b9184" },
        { name: "Line", hex: "#2e2926" },
        { name: "Accent", hex: "#d8503a", note: "Projektorwarm" },
      ],
    },
  ],
  selectedPaletteId: "kalk",
  colors: [
    { name: "Paper", hex: "#d8d2c6" },
    { name: "Surface", hex: "#e5e0d6" },
    { name: "Ink", hex: "#17130f" },
    { name: "Muted", hex: "#4e483d" },
    { name: "Line", hex: "#b6afa0" },
    { name: "Accent", hex: "#8c1f18" },
  ],

  // --- This site's own pairings, researched for this brief ----------------
  fontPairings: [
    {
      id: "k19-anton-petrona",
      label: "Aushang",
      display: "Anton",
      body: "Petrona",
      displayStack: 'Anton, "Arial Narrow", sans-serif',
      bodyStack: "Petrona, Georgia, serif",
      googleFamilies: ["Anton", "Petrona"],
      recommended: true,
      why:
        "Anton ist die Schrift von geklebten Programmzetteln: fett, schmal, ohne Manieren. Petrona hält die Filmtexte lesbar, ohne in Kino-Kitsch zu kippen.",
      source: "Google Fonts",
      tags: ["poster", "cinema", "loud"],
    },
    {
      id: "k19-vg5000-public",
      label: "Minitel",
      display: "VG5000 (Velvetyne)",
      body: "Public Sans",
      displayStack: 'VG5000, "Courier New", monospace',
      bodyStack: '"Public Sans", "Segoe UI", sans-serif',
      googleFamilies: ["Public Sans"],
      why:
        "VG5000 kommt aus dem französischen Minitel-Zeichensatz — Rasterschrift mit echter Herkunft, passt zu 16mm und zu einem Verein, der nichts glättet. Braucht Self-Hosting.",
      source: "Velvetyne (libre) — self-host",
      tags: ["cinema", "raster", "weird"],
      selfHost: true,
      foundryUrl: "https://velvetyne.fr/fonts/vg5000/",
    },
    {
      id: "k19-bigshoulders-literata",
      label: "Programmheft",
      display: "Big Shoulders Display",
      body: "Literata",
      displayStack: '"Big Shoulders Display", "Arial Narrow", sans-serif',
      bodyStack: "Literata, Georgia, serif",
      googleFamilies: ["Big Shoulders Display", "Literata"],
      why:
        "Leiser Gegenvorschlag: schmaler als Anton, mit Lese-Serif darunter. Falls sich der Verein gegen die Plakatlautstärke entscheidet.",
      source: "Google Fonts",
      tags: ["poster", "reading", "calm"],
    },
  ],
  selectedFontId: "k19-anton-petrona",
  sampleText: "Do 19:30 · Stalker · 16mm · 161 Min · OmU",

  // --- Rhythm --------------------------------------------------------------
  rhythm: [
    "Diese Woche",
    "Der Raum",
    "Spielplan",
    "Mitglied werden",
    "Anfahrt",
  ],
  sections: [
    {
      id: "hero",
      label: "Diese Woche",
      anchor: "#diese-woche",
      job: "Ein Film, ein Datum, eine Uhrzeit. Sonst nichts.",
    },
    {
      id: "raum",
      label: "Der Raum",
      anchor: "#raum",
      job: "Ein Foto vom Gewölbe. 40 Plätze ehrlich benennen.",
    },
    {
      id: "spielplan",
      label: "Spielplan",
      anchor: "#spielplan",
      job: "Die Tabelle. Das Signature-Element.",
    },
    {
      id: "cta",
      label: "Mitglied werden",
      anchor: "#mitglied",
      job: "Ein Ask: Mitgliedschaft, 30 Euro im Jahr.",
    },
  ],

  doList: [
    "Termine vor Beschreibung — wer scrollt, sucht ein Datum",
    "Spielplan als Liste, nie als Card-Grid",
    "Rot nur für ausverkauft und den einen CTA",
    "Fotos vom echten Raum, auch wenn er unaufgeräumt ist",
  ],
  dontList: [
    "Fast-Schwarz mit Amber und Kontrast-Serif — der Standard-Kino-AI-Look",
    "Filmstill-Collage als Hero",
    "Erfundene Besucherzahlen oder Presse-Zitate",
    "Drei gleiche Cards für Programm, Verein, Kontakt",
  ],

  components: ["Ticket-Button", "Spielplan-Zeile", "Newsletter-Feld"],
  componentVariants: ALL_COMPONENT_VARIANTS,
  selectedComponents: {
    button: "btn-outline",
    card: "card-list",
    login: "login-inline",
    // nav-underline works on a nav that is only a wordmark plus links, which
    // is what this site has. nav-minimal only hides a `.site-nav .btn`, so on
    // a nav without one it would look like the Lab was doing nothing.
    nav: "nav-underline",
  },

  spacingOptions: DEFAULT_SPACING,
  radiusOptions: DEFAULT_RADII,
  shadowOptions: DEFAULT_SHADOWS,
  typeScaleOptions: DEFAULT_TYPE_SCALES,
  motionPresets: DEFAULT_MOTION_PRESETS,
  selectedSpacingId: "space-grid",
  selectedRadiusId: "radius-sharp",
  selectedShadowId: "shadow-none",
  selectedTypeScaleId: "type-poster",
  selectedMotionId: "motion-poster",

  brandChecks: [
    { id: "brand-hero", label: "Ohne Nav erkennt man den Keller am ersten Bild" },
    { id: "one-comp", label: "Erster Viewport ist ein Moment, kein Widget-Raster" },
    { id: "signature", label: "Spielplan-Tabelle ist als Signature erkennbar" },
    { id: "no-slop-hero", label: "Kein Amber-auf-Schwarz-Kino-Klischee" },
  ],

  assets: [
    {
      id: "hero",
      role: "Gewölbe, leer, Licht an",
      status: "todo",
      path: "",
      notes: "Weitwinkel vom Eingang. Nicht aufgeräumt, nicht gerendert.",
    },
    {
      id: "motif",
      role: "16mm-Projektor, Detail",
      status: "todo",
      path: "",
      notes: "Wiederkehrt klein zwischen den Spielplan-Wochen",
    },
    {
      id: "og",
      role: "OG-Bild",
      status: "todo",
      path: "",
      notes: "Kalk + Rot, Wochendatum als Typo",
    },
  ],

  motionNotes: [
    "Motion-Preset: Plakat. Sections sind da oder nicht, kein Gleiten.",
    "Kein Hero-Loop, das Foto steht",
    "Keine Glows, kein Parallax auf dem Gewölbe-Bild",
  ],
  constructionRules: {
    do: ["Full-bleed Foto vom Raum", "Tabelle über die volle Breite"],
    dont: ["Filmstills in gerundeten Cards", "Vorhang-Gradient als Deko"],
  },

  copyPrinciples: COPY_PRINCIPLES.map((p) => `${p.title} — ${p.attribution}`),
  copyRewrites: [
    {
      id: "hero",
      section: "Hero",
      before:
        "Entdecke ein einzigartiges Kinoerlebnis — unser kuratiertes Programm bringt dir die Magie des Films näher denn je.",
      after: "Donnerstag 19:30. Stalker auf 16mm. 40 Plätze, keine Reservierung.",
      why:
        "Nennt das Datum, den Film, das Format und die harte Einschränkung. Kein Erlebnis-Vokabular, kein Gedankenstrich.",
    },
    {
      id: "raum",
      section: "Der Raum",
      before:
        "Ein Ort, der Geschichte atmet und Filmliebhaber aus aller Welt zusammenbringt.",
      after:
        "Ein Gewölbe unter einem Wohnhaus im 19. Bezirk. Niedrig, kalt, gut für Ton. Vierzig Klappstühle.",
      why: "Beschreibt, was man sieht und spürt. Keine erfundene Reichweite.",
    },
    {
      id: "cta",
      section: "Mitglied werden",
      before: "Werde Teil unserer wachsenden Community und unterstütze uns!",
      after:
        "Mitgliedschaft: 30 Euro im Jahr, jede Vorstellung 4 Euro statt 8. Kündbar per Mail.",
      why: "Ein Preis, ein Vorteil, eine Ausstiegsbedingung. Kein Community-Versprechen.",
    },
  ],
  bannedWords: DEFAULT_BANNED_WORDS,
  locks: { fonts: false, components: false, copy: false, tokens: false },
};

/**
 * The other end of the range: a config that brings almost nothing and lets the
 * industry preset pick the starting point. Use this on day one, then grow it
 * into the shape above as the research lands. Even here the Lab does not open
 * on the kit's array order — `industry` decides.
 */
export const minimalPresetConfig: DesignLabConfig = {
  projectName: "COCO",
  brief:
    "Sprach-App. Fängt den Moment ab, in dem einem mitten im Satz das Wort fehlt, und flüstert es zurück. Private Beta.",
  industry: "product",
  mood: ["ruhig", "konkret", "menschlich"],
  brandPremise:
    "Aussetzer. Nicht Lernen, nicht Fortschritt — der eine Moment, in dem das Wort weg ist. Die ganze Seite handelt von diesem Moment.",
  signatureElement:
    "Ein echtes Audio-Schnipsel des Aussetzers, abspielbar im Hero. Kein Waveform-Ornament, die tatsächliche Aufnahme.",
  references: [
    {
      title: "Refero",
      url: "https://refero.design/",
      borrow: "Wie ruhige Produktseiten Hierarchie bauen — nicht deren Farben",
    },
  ],
  rhythm: ["Hero", "Der Moment", "Wie es funktioniert", "Beta"],
  colors: [],
  doList: ["Ein Ask pro Screen", "Den Aussetzer benennen, nicht die Technik"],
  dontList: ["AI-Vokabular im Hero", "Screenshot in schwebendem Browser-Rahmen"],
  fontPairings: [],
  assets: [],
  selectedMotionId: "motion-fade-up",
  motionNotes: ["Ein Move: der Ton startet, nichts sonst bewegt sich"],
  constructionRules: { do: [], dont: [] },
  copyPrinciples: COPY_PRINCIPLES.map((p) => `${p.title} — ${p.attribution}`),
  copyRewrites: [],
  bannedWords: DEFAULT_BANNED_WORDS,
};
