export { DesignLab } from "./DesignLab";
export type {
  DesignLabConfig,
  FontPairing,
  LabMode,
  ColorToken,
  CopyRewrite,
  GraphicsAsset,
  ComponentVariant,
  IndustryPreset,
  BriefSuggestion,
  MotionPreset,
  TypeScaleOption,
  ScaleOption,
  LabLocks,
  SlopScanResult,
} from "./types";
export {
  exampleDesignLabConfig,
  minimalPresetConfig,
} from "./exampleConfig";
export {
  DEFAULT_FONT_CATALOG,
  KIT_FONT_IDS,
  mergeFontCatalog,
} from "./data/fontCatalog";
export { mergeAllFonts } from "./data/allFonts";
export { SEARCH_FONT_CATALOG, searchFonts } from "./data/searchFontCatalog";
export {
  DESIGN_SKILLS,
  findSkill,
  searchSkills,
  skillBuildsVersion,
} from "./data/skillLibrary";
export { INSPIRATION_SOURCES, INSPIRATION_RULE } from "./data/inspiration";
export {
  DEFAULT_PALETTE_PRESETS,
  KIT_PALETTE_IDS,
  findPalette,
  mergePalettes,
} from "./data/palettePresets";
export {
  INDUSTRY_PRESETS,
  PRESET_IDS,
  findPreset,
  resolveStartingPoint,
  suggestFromBrief,
} from "./data/industryPresets";
export {
  DEFAULT_MOTION_PRESETS,
  KIT_MOTION_IDS,
  findMotionPreset,
} from "./data/motionPresets";
export {
  scanHostBindings,
  scanSections,
  countOutsideLab,
  GROUP_FOR_VARIANT,
  type HostBindings,
  type BindingCount,
  type BindingGroup,
  type SectionBinding,
} from "./lib/scanHostBindings";
export { Collapsible } from "./shell/Collapsible";
export { ComponentPreviewStrip } from "./shell/ComponentPreviewStrip";
export {
  ALL_COMPONENT_VARIANTS,
  DEFAULT_SPACING,
  DEFAULT_RADII,
  DEFAULT_SHADOWS,
  DEFAULT_TYPE_SCALES,
} from "./data/componentPresets";
export { COPY_PRINCIPLES, COPY_SOURCES } from "./data/copyPrinciples";
export { AI_WRITING_PATTERNS } from "./data/aiWritingPatterns";
export { scanForSlop } from "./lib/slopScanner";
export {
  runSiteChecks,
  type CheckContext,
  type SiteCheckResult,
} from "./lib/runSiteChecks";
export {
  applyCopyToHost,
  applyFontToHost,
  applyPaletteToHost,
  applyAssetToHost,
  applyScaleToHost,
  applyTypeScaleToHost,
  applyMotionToHost,
  clearMotionHost,
} from "./lib/applyToHost";
export {
  buildDesignMdSnippet,
  type LabDecisions,
} from "./lib/buildDesignMdSnippet";
export type { BrandPalette } from "./types";
