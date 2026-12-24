export type LabMode =
  | "website"
  | "skills"
  | "system"
  | "graphics"
  | "copy"
  | "check";

export type ColorToken = {
  name: string;
  hex: string;
  note?: string;
};

export type BrandPalette = {
  id: string;
  label: string;
  /** Full-site theme note, e.g. warm light or full dark */
  note?: string;
  colors: ColorToken[];
  /** Free tags used by preset matching and the "fits this brief" hints */
  tags?: string[];
  /**
   * Named AI-cliche this theme sits close to. Shown in the Lab so the choice
   * is deliberate instead of accidental. Empty = no known cliche.
   */
  cliche?: string;
  /** Filled by mergePalettes — where this theme came from. */
  origin?: "project" | "kit";
};

export type FontPairing = {
  id: string;
  label: string;
  display: string;
  body: string;
  displayStack: string;
  bodyStack: string;
  googleFamilies?: string[];
  recommended?: boolean;
  why?: string;
  source?: string;
  /** Free tags used by preset matching (editorial, poster, tools, warm, …) */
  tags?: string[];
  /** True when the faces are not on the Google CDN and must be self-hosted. */
  selfHost?: boolean;
  /** Where to download the files when selfHost is true. */
  foundryUrl?: string;
  /** Filled by mergeFontCatalog — where this pairing came from. */
  origin?: "project" | "kit";
};

/**
 * Type scale. The single biggest "this site feels different" lever after
 * colour and face choice, so it is a first-class option, not a hardcode.
 */
export type TypeScaleOption = {
  id: string;
  label: string;
  note?: string;
  recommended?: boolean;
  /** CSS length or clamp() for h1 / .display */
  displaySize: string;
  displayWeight: string;
  displayTracking: string;
  displayLeading: string;
  bodySize: string;
  bodyLeading: string;
  /** Reading measure, in ch */
  measure: string;
};

/**
 * A starting point derived from the brief, not a finished design.
 * Each preset points at a DIFFERENT theme + face so two industries never
 * land on the same page.
 */
export type IndustryPreset = {
  id: string;
  label: string;
  /** Words in a brief that should match this preset. Lowercase, DE + EN. */
  keywords: string[];
  /** Mood words this preset carries. */
  mood: string[];
  paletteId: string;
  fontId: string;
  typeScaleId: string;
  motionId: string;
  spacingId: string;
  radiusId: string;
  shadowId: string;
  components: {
    button?: string;
    card?: string;
    login?: string;
    nav?: string;
  };
  /** One sentence: why this combination for this kind of site. */
  why: string;
  /** The look this industry defaults to when nobody thinks. Steer around it. */
  avoid: string;
  /** A concrete signature element idea to spend the boldness budget on. */
  signature: string;
  /** A second, deliberately different direction so the choice stays a choice. */
  alternatePaletteId?: string;
  alternateFontId?: string;
};

export type BriefSuggestion = {
  preset: IndustryPreset;
  score: number;
  matched: string[];
};

export type GraphicsAsset = {
  id: string;
  role: string;
  notes?: string;
  status: "todo" | "wip" | "done";
  /** Public URL or path, e.g. /images/hero.jpg */
  path?: string;
};

export type CopyRewrite = {
  id: string;
  section: string;
  before: string;
  after: string;
  why: string;
};

export type ScaleOption = {
  id: string;
  label: string;
  value: string;
  note?: string;
  recommended?: boolean;
};

export type MotionPreset = {
  id: string;
  label: string;
  note?: string;
  why?: string;
  recommended?: boolean;
};

export type ComponentVariant = {
  id: string;
  group: "button" | "card" | "login" | "nav";
  label: string;
  description: string;
};

export type SiteSection = {
  id: string;
  label: string;
  anchor?: string;
  job: string;
};

export type BrandCheck = {
  id: string;
  label: string;
  pass?: boolean;
  note?: string;
};

export type LabLocks = {
  fonts?: boolean;
  components?: boolean;
  copy?: boolean;
  tokens?: boolean;
};

export type DesignLabConfig = {
  projectName: string;
  routeLabel?: string;
  /** One plain sentence describing the product. Feeds preset matching. */
  brief?: string;
  /**
   * Marketing site or app chrome. Apple Design only builds a version when
   * this is `"app"`. Default is `"site"`.
   */
  surface?: "site" | "app";
  /** Preset id from industryPresets, or a free industry word. */
  industry?: string;
  /** Tone words from DESIGN.md. */
  mood?: string[];
  /**
   * ONE real word or idea from this subject's world that the whole site
   * teaches. Borrowed from the 10k-websites design package.
   */
  brandPremise?: string;
  /** The one loud element unique to this site. Everything else stays quiet. */
  signatureElement?: string;
  /**
   * Project-level recommendation. Set this per site so the Lab never falls
   * back to the kit's global default.
   */
  recommended?: {
    paletteId?: string;
    fontId?: string;
    typeScaleId?: string;
    motionId?: string;
    why?: string;
  };
  references: { title: string; url?: string; borrow: string }[];
  rhythm: string[];
  sections?: SiteSection[];
  brandChecks?: BrandCheck[];
  /** Active colors (usually from selected palette) */
  colors: ColorToken[];
  /** Full-site themes — light, dark, and brand variants */
  palettes?: BrandPalette[];
  selectedPaletteId?: string;
  doList: string[];
  dontList: string[];
  components?: string[];
  componentVariants?: ComponentVariant[];
  selectedComponents?: {
    button?: string;
    card?: string;
    login?: string;
    nav?: string;
  };
  spacingOptions?: ScaleOption[];
  radiusOptions?: ScaleOption[];
  shadowOptions?: ScaleOption[];
  typeScaleOptions?: TypeScaleOption[];
  motionPresets?: MotionPreset[];
  selectedSpacingId?: string;
  selectedRadiusId?: string;
  selectedShadowId?: string;
  selectedTypeScaleId?: string;
  selectedMotionId?: string;
  fontPairings: FontPairing[];
  selectedFontId?: string;
  sampleText?: string;
  assets: GraphicsAsset[];
  motionNotes: string[];
  constructionRules: { do: string[]; dont: string[] };
  copyPrinciples: string[];
  copyRewrites: CopyRewrite[];
  bannedWords: string[];
  locks?: LabLocks;
};

export type SlopHit = {
  patternId: string;
  label: string;
  match: string;
  source: string;
};

export type SlopScanResult = {
  flagCount: number;
  hits: SlopHit[];
};
