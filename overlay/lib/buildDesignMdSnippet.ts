import type {
  BrandPalette,
  ColorToken,
  CopyRewrite,
  FontPairing,
  IndustryPreset,
  MotionPreset,
  ScaleOption,
  TypeScaleOption,
} from "../types";
import type { SiteCheckResult } from "./runSiteChecks";

export type LabDecisions = {
  projectName: string;
  preset?: IndustryPreset | null;
  brandPremise?: string;
  signatureElement?: string;
  typeScale?: TypeScaleOption;
  motion?: MotionPreset;
  usesKitPalette?: boolean;
  usesKitFont?: boolean;
  font?: FontPairing | null;
  colors: ColorToken[];
  palette?: BrandPalette | null;
  components: {
    button?: string;
    card?: string;
    login?: string;
    nav?: string;
  };
  spacing?: ScaleOption;
  radius?: ScaleOption;
  shadow?: ScaleOption;
  copyRewrites: CopyRewrite[];
  checkResults?: SiteCheckResult[];
};

/**
 * The TypeScript half of the save. The markdown goes into DESIGN.md as a
 * record; this block goes into designLabConfig.ts so a reload keeps the
 * decisions instead of falling back to config defaults.
 */
function buildConfigPatch(d: LabDecisions): string {
  const q = (v?: string) => (v ? JSON.stringify(v) : "undefined");
  const palette = d.palette;
  const paletteBlock = palette
    ? `  // Copy this into \`palettes\` if you tuned the hexes by hand.
  // {
  //   id: ${JSON.stringify(palette.id)},
  //   label: ${JSON.stringify(palette.label)},
  //   colors: ${JSON.stringify(d.colors)},
  // },`
    : "";
  return `// designLabConfig.ts — paste over the matching keys
export const designLabConfig: DesignLabConfig = {
  // …
  selectedPaletteId: ${q(palette?.id)},
  selectedFontId: ${q(d.font?.id)},
  selectedTypeScaleId: ${q(d.typeScale?.id)},
  selectedMotionId: ${q(d.motion?.id)},
  selectedSpacingId: ${q(d.spacing?.id)},
  selectedRadiusId: ${q(d.radius?.id)},
  selectedShadowId: ${q(d.shadow?.id)},
  selectedComponents: ${JSON.stringify(d.components)},
${paletteBlock}
};`;
}

export function buildDesignMdSnippet(d: LabDecisions): string {
  const fontLine = d.font
    ? `${d.font.display} + ${d.font.body} (${d.font.id})${d.font.why ? ` — ${d.font.why}` : ""}`
    : "(none selected)";
  const themeLine = d.palette
    ? `${d.palette.label} (${d.palette.id})${d.palette.note ? ` — ${d.palette.note}` : ""}`
    : "(none selected)";
  const colors = d.colors.map((c) => `- ${c.name}: ${c.hex}`).join("\n");
  const copy = d.copyRewrites
    .map(
      (r) => `### ${r.section}\n**After:** ${r.after}\n**Why:** ${r.why}`
    )
    .join("\n\n");
  const checks = d.checkResults?.length
    ? d.checkResults
        .filter((r) => !r.manual)
        .map((r) => `- ${r.status.toUpperCase()}: ${r.label} — ${r.detail}`)
        .join("\n")
    : "(run Check tab scan before save)";

  const presetLine = d.preset
    ? `${d.preset.label} (${d.preset.id}) — ${d.preset.why}`
    : "(kein Preset — Wahl von Hand, Begründung unten eintragen)";
  const defaultsWarning =
    d.usesKitPalette || d.usesKitFont
      ? `\n> **Achtung:** ${[
          d.usesKitPalette ? "Theme" : null,
          d.usesKitFont ? "Font-Pairing" : null,
        ]
          .filter(Boolean)
          .join(
            " und "
          )} kommt unverändert aus dem Kit-Katalog. Entweder hier begründen, warum das für diese Marke die richtige Wahl ist, oder eigene Werte recherchieren.\n`
      : "";

  return `## Decision log (from Design Lab)
${defaultsWarning}
| Choice | Value |
|--------|--------|
| Preset / Branche | ${presetLine} |
| Brand premise | ${d.brandPremise ?? "(fehlt — ein echtes Wort aus der Welt dieser Marke)"} |
| Signature element | ${d.signatureElement ?? "(fehlt — was fiele auf, wenn man es entfernt?)"} |
| Site theme | ${themeLine} |
| Font | ${fontLine} |
| Type scale | ${d.typeScale ? `${d.typeScale.label} (${d.typeScale.id}) — ${d.typeScale.displaySize}, Maß ${d.typeScale.measure}` : "—"} |
| Motion | ${d.motion ? `${d.motion.label} (${d.motion.id})${d.motion.note ? ` — ${d.motion.note}` : ""}` : "—"} |
| Button | ${d.components.button ?? "—"} |
| Card | ${d.components.card ?? "—"} |
| Login | ${d.components.login ?? "—"} |
| Nav | ${d.components.nav ?? "—"} |
| Spacing | ${d.spacing ? `${d.spacing.label} (${d.spacing.value})` : "—"} |
| Radius | ${d.radius ? `${d.radius.label} (${d.radius.value})` : "—"} |
| Shadow | ${d.shadow ? `${d.shadow.label} (${d.shadow.value})` : "—"} |

### Colors
${colors || "- (none)"}

### Check scan
${checks}

### Copy after
${copy || "(none)"}

### designLabConfig.ts

\`\`\`ts
${buildConfigPatch(d)}
\`\`\`
`;
}
