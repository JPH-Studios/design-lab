import type {
  ComponentVariant,
  ScaleOption,
  TypeScaleOption,
} from "../types";

export const DEFAULT_BUTTON_VARIANTS: ComponentVariant[] = [
  {
    id: "btn-solid",
    group: "button",
    label: "Solid ink",
    description: "Filled primary. Highest emphasis. No pills-by-default.",
  },
  {
    id: "btn-outline",
    group: "button",
    label: "Outline",
    description: "Bordered secondary action.",
  },
  {
    id: "btn-ghost",
    group: "button",
    label: "Ghost",
    description: "Quiet tertiary. Hover reveals surface.",
  },
  {
    id: "btn-text",
    group: "button",
    label: "Text link",
    description: "Inline / low chrome. Good for secondary nav.",
  },
  {
    id: "btn-soft",
    group: "button",
    label: "Soft fill",
    description: "Tinted surface, not neon glow.",
  },
  {
    id: "btn-wide",
    group: "button",
    label: "Breit",
    description: "Volle Spaltenbreite, ruhige Mitte. Für einen einzigen Ask.",
  },
  {
    id: "btn-accent",
    group: "button",
    label: "Akzent",
    description: "Gefüllt in der Akzentfarbe statt in Ink. Nur ein Button pro Seite.",
  },
  {
    id: "btn-pill",
    group: "button",
    label: "Pille",
    description: "Rund, unabhängig vom Radius-Token. Freundlich, schnell abgenutzt.",
  },
];

export const DEFAULT_CARD_VARIANTS: ComponentVariant[] = [
  {
    id: "card-editorial",
    group: "card",
    label: "Editorial block",
    description: "Title + body, no box chrome. Prefer this over Card-O-Calypse.",
  },
  {
    id: "card-bordered",
    group: "card",
    label: "Bordered",
    description: "Hairline border only when interaction needs a container.",
  },
  {
    id: "card-split",
    group: "card",
    label: "Split media",
    description: "Image plane + text. One story, not three identical tiles.",
  },
  {
    id: "card-list",
    group: "card",
    label: "List row",
    description: "Stacked rows. Avoid 01/02/03 index chrome.",
  },
  {
    id: "card-quote",
    group: "card",
    label: "Zitat",
    description: "Großer Text mit Akzent-Kante links. Für echte Zitate, nie für erfundene.",
  },
  {
    id: "card-stat",
    group: "card",
    label: "Zahl",
    description: "Eine große Zahl über einer Zeile Kontext. Nur mit belegbaren Zahlen.",
  },
  {
    id: "card-inset",
    group: "card",
    label: "Eingelassen",
    description: "Vertiefte Fläche statt erhobener Karte. Kein Schatten, keine Schwebe.",
  },
];

export const DEFAULT_LOGIN_VARIANTS: ComponentVariant[] = [
  {
    id: "login-compact",
    group: "login",
    label: "Compact login",
    description: "Email + password + one submit. Labels visible.",
  },
  {
    id: "login-stacked",
    group: "login",
    label: "Stacked fields",
    description: "Spacious vertical form for calm onboarding.",
  },
  {
    id: "login-inline",
    group: "login",
    label: "Inline email + CTA",
    description: "Waitlist / beta capture. One ask.",
  },
  {
    id: "login-split",
    group: "login",
    label: "Split panel",
    description: "Media left, form right. Desktop-first.",
  },
];

export const DEFAULT_NAV_VARIANTS: ComponentVariant[] = [
  {
    id: "nav-wordmark-cta",
    group: "nav",
    label: "Wordmark + CTA",
    description: "Brand left, primary ask right.",
  },
  {
    id: "nav-minimal",
    group: "nav",
    label: "Minimal links",
    description: "Few links, no pill cluster.",
  },
  {
    id: "nav-mark",
    group: "nav",
    label: "Mark only",
    description: "Quiet chrome when the hero carries the brand.",
  },
  {
    id: "nav-centered",
    group: "nav",
    label: "Zentriert",
    description: "Wortmarke mittig, Links darunter. Braucht keinen Button.",
  },
  {
    id: "nav-stacked",
    group: "nav",
    label: "Gestapelt",
    description: "Marke über den Links, linksbündig. Editorial-Kopf.",
  },
  {
    id: "nav-underline",
    group: "nav",
    label: "Unterstrichen",
    description: "Links mit Linie, Marke gesperrt. Wirkt auch ohne Button in der Nav.",
  },
  {
    id: "nav-blur",
    group: "nav",
    label: "Sticky blur",
    description: "Bleibt oben stehen, Grund wird milchig. Ein Effekt, kein Glas-Ornament.",
  },
];

export const ALL_COMPONENT_VARIANTS: ComponentVariant[] = [
  ...DEFAULT_BUTTON_VARIANTS,
  ...DEFAULT_CARD_VARIANTS,
  ...DEFAULT_LOGIN_VARIANTS,
  ...DEFAULT_NAV_VARIANTS,
];

export const DEFAULT_SPACING: ScaleOption[] = [
  { id: "space-tight", label: "Tight", value: "0.75rem", note: "Dense tools, tables, dashboards" },
  { id: "space-base", label: "Base", value: "1rem", note: "Default rhythm" },
  { id: "space-airy", label: "Airy", value: "1.5rem", note: "Marketing calm" },
  { id: "space-wide", label: "Wide", value: "2rem", note: "Editorial luxury" },
  {
    id: "space-poster",
    label: "Poster",
    value: "3rem",
    note: "Sehr wenig auf der Seite, jedes Element bekommt Luft. Braucht starke Bilder.",
  },
  {
    id: "space-grid",
    label: "Raster",
    value: "1.25rem",
    note: "Gleichmäßig, fast systematisch — Programm, Katalog, Archiv.",
  },
];

export const DEFAULT_RADII: ScaleOption[] = [
  { id: "radius-sharp", label: "Sharp", value: "0", note: "Print / confident" },
  {
    id: "radius-hair",
    label: "Hauchdünn",
    value: "2px",
    note: "Fast scharf, nimmt nur die Härte raus.",
  },
  { id: "radius-soft", label: "Soft", value: "6px", note: "Subtle" },
  { id: "radius-round", label: "Rounded", value: "12px", note: "Friendly" },
  {
    id: "radius-pill",
    label: "Pill",
    value: "999px",
    note: "Use sparingly — not every button",
  },
];

export const DEFAULT_SHADOWS: ScaleOption[] = [
  { id: "shadow-none", label: "None", value: "none", note: "Prefer borders" },
  {
    id: "shadow-soft",
    label: "Soft",
    value: "0 8px 24px rgba(23,22,16,0.08)",
    note: "One elevation max",
  },
  {
    id: "shadow-lift",
    label: "Lift",
    value: "0 16px 40px rgba(23,22,16,0.12)",
    note: "Rare: modals only",
  },
  {
    id: "shadow-print",
    label: "Druck",
    value: "4px 4px 0 var(--color-ink)",
    note: "Harter versetzter Block statt Weichzeichner. Nur mit Radius Sharp.",
  },
];

/**
 * Type scale. Colour and face get all the attention, but the scale is what
 * makes two sites with the same palette feel like different places: how big
 * the headline gets, how tight it tracks, how wide the reading measure runs.
 */
export const DEFAULT_TYPE_SCALES: TypeScaleOption[] = [
  {
    id: "type-editorial",
    label: "Editorial",
    note: "Große ruhige Headline, enge Laufweite, schmales Lesemaß. Magazin.",
    displaySize: "clamp(2.6rem, 6vw, 4.6rem)",
    displayWeight: "400",
    displayTracking: "-0.02em",
    displayLeading: "1.04",
    bodySize: "1.0625rem",
    bodyLeading: "1.65",
    measure: "66ch",
  },
  {
    id: "type-poster",
    label: "Plakat",
    note: "Headline dominiert die Seite, Zeilen fast auf Kante. Braucht wenig Text.",
    displaySize: "clamp(3.2rem, 11vw, 8rem)",
    displayWeight: "700",
    displayTracking: "-0.035em",
    displayLeading: "0.92",
    bodySize: "1rem",
    bodyLeading: "1.55",
    measure: "52ch",
  },
  {
    id: "type-quiet",
    label: "Leise",
    note: "Bescheidene Headline, viel Durchschuss. Text trägt, nicht die Größe.",
    displaySize: "clamp(1.9rem, 3.4vw, 2.9rem)",
    displayWeight: "500",
    displayTracking: "-0.005em",
    displayLeading: "1.2",
    bodySize: "1.0625rem",
    bodyLeading: "1.75",
    measure: "62ch",
  },
  {
    id: "type-compact",
    label: "Kompakt",
    note: "Werkzeug-Dichte. Kleine Headline, breites Maß, kurzer Zeilenabstand.",
    displaySize: "clamp(1.7rem, 2.6vw, 2.3rem)",
    displayWeight: "600",
    displayTracking: "-0.01em",
    displayLeading: "1.25",
    bodySize: "0.9375rem",
    bodyLeading: "1.55",
    measure: "74ch",
  },
  {
    id: "type-brut",
    label: "Brut",
    note: "Schwer, weit gesperrt, harte Kanten. Nur mit einem Signature-Element, sonst nur laut.",
    displaySize: "clamp(2.4rem, 7vw, 5.4rem)",
    displayWeight: "800",
    displayTracking: "0.01em",
    displayLeading: "1.0",
    bodySize: "1rem",
    bodyLeading: "1.5",
    measure: "58ch",
  },
];
