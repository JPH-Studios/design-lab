import { useEffect, useMemo, useRef, useState } from "react";
import { LabShell } from "./shell/LabShell";
import { KIT_FONT_IDS } from "./data/fontCatalog";
import { mergeAllFonts } from "./data/allFonts";
import {
  findSkill,
  skillBuildsVersion,
  type SkillRecipe,
} from "./data/skillLibrary";
import { KIT_PALETTE_IDS, mergePalettes } from "./data/palettePresets";
import { resolveStartingPoint } from "./data/industryPresets";
import { DEFAULT_MOTION_PRESETS } from "./data/motionPresets";
import { ComponentPreviewStrip } from "./shell/ComponentPreviewStrip";
import {
  DEFAULT_RADII,
  DEFAULT_SHADOWS,
  DEFAULT_SPACING,
  DEFAULT_TYPE_SCALES,
} from "./data/componentPresets";
import { ensureGoogleFonts } from "./lib/loadFonts";
import {
  applyAssetToHost,
  applyComponentsToHost,
  applyCopyToHost,
  applyFontToHost,
  applyInspectorOpen,
  applyPaletteToHost,
  applyScaleToHost,
  applyTokenByName,
  applyTypeScaleToHost,
  applyMotionToHost,
  clearInspectorHost,
  clearMotionHost,
} from "./lib/applyToHost";
import {
  buildDesignMdSnippet,
  type LabDecisions,
} from "./lib/buildDesignMdSnippet";
import type {
  BrandCheck,
  ColorToken,
  CopyRewrite,
  DesignLabConfig,
  FontPairing,
  GraphicsAsset,
  LabMode,
} from "./types";
import type { CheckContext, CheckFixId, SiteCheckResult } from "./lib/runSiteChecks";
import type { SkillVersion } from "./pages/SkillsPage";
import "./shell/lab-shell.css";

type Props = {
  config: DesignLabConfig;
  enabled?: boolean;
  onFontSelect?: (pairing: FontPairing) => void;
  onCopyApply?: (rewrite: CopyRewrite) => void;
  onSave?: (decisions: LabDecisions, markdown: string) => void;
};

export function DesignLab({
  config,
  enabled = true,
  onFontSelect,
  onCopyApply,
  onSave,
}: Props) {
  const palettes = useMemo(
    () => mergePalettes(config.palettes),
    [config.palettes]
  );
  const pairings = useMemo(
    () => mergeAllFonts(config.fontPairings),
    [config.fontPairings]
  );
  const surface = config.surface ?? "site";

  /**
   * Where this site starts. Project config wins, then the project-level
   * `recommended`, then the industry preset. The kit's array order is the last
   * resort, not the default — that ordering is what made every v1 site open on
   * warm paper and Instrument Serif.
   */
  const start = useMemo(
    () =>
      resolveStartingPoint({
        industry: config.industry,
        brief: config.brief,
        recommended: config.recommended,
        selectedPaletteId: config.selectedPaletteId,
        selectedFontId: config.selectedFontId,
        selectedTypeScaleId: config.selectedTypeScaleId,
        selectedSpacingId: config.selectedSpacingId,
        selectedRadiusId: config.selectedRadiusId,
        selectedShadowId: config.selectedShadowId,
      }),
    [config]
  );

  // Scale options fall back to kit defaults here as well as in the UI. In v1
  // only the UI fell back, so clicking an option on a config without
  // spacingOptions rendered a selection that never reached the page.
  const spacingOptions = config.spacingOptions?.length
    ? config.spacingOptions
    : DEFAULT_SPACING;
  const radiusOptions = config.radiusOptions?.length
    ? config.radiusOptions
    : DEFAULT_RADII;
  const shadowOptions = config.shadowOptions?.length
    ? config.shadowOptions
    : DEFAULT_SHADOWS;
  const typeScaleOptions = config.typeScaleOptions?.length
    ? config.typeScaleOptions
    : DEFAULT_TYPE_SCALES;
  const motionPresets = config.motionPresets?.length
    ? config.motionPresets
    : DEFAULT_MOTION_PRESETS;

  const initialPalette =
    palettes.find((p) => p.id === start.paletteId) ?? palettes[0];

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<LabMode>("system");
  const [saveStatus, setSaveStatus] = useState("");
  const [sample, setSample] = useState(
    config.sampleText ?? "You know the word. Under pressure it is gone."
  );
  const [selectedFontId, setSelectedFontId] = useState<string | null>(
    start.fontId ??
      pairings.find((p) => p.origin === "project" && p.recommended)?.id ??
      pairings.find((p) => p.origin === "project")?.id ??
      pairings.find((p) => p.recommended)?.id ??
      pairings[0]?.id ??
      null
  );
  const [compareFontId, setCompareFontId] = useState<string | null>(null);
  const [selectedComponents, setSelectedComponents] = useState(
    config.selectedComponents ??
      start.preset?.components ?? {
        button: "btn-solid",
        card: "card-editorial",
        login: "login-inline",
        nav: "nav-wordmark-cta",
      }
  );
  const [spacingId, setSpacingId] = useState(
    start.spacingId ?? spacingOptions[0]?.id ?? "space-airy"
  );
  const [radiusId, setRadiusId] = useState(
    start.radiusId ?? radiusOptions[0]?.id ?? "radius-soft"
  );
  const [shadowId, setShadowId] = useState(
    start.shadowId ?? shadowOptions[0]?.id ?? "shadow-none"
  );
  const [typeScaleId, setTypeScaleId] = useState(
    start.typeScaleId ?? typeScaleOptions[0]?.id ?? "type-editorial"
  );
  const [motionId, setMotionId] = useState(
    config.selectedMotionId ??
      config.recommended?.motionId ??
      start.preset?.motionId ??
      "motion-none"
  );
  const [previewStripOpen, setPreviewStripOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [rewrites, setRewrites] = useState<CopyRewrite[]>(config.copyRewrites);
  const [colors, setColors] = useState<ColorToken[]>(
    config.colors.length
      ? config.colors
      : (initialPalette?.colors.map((c) => ({ ...c })) ?? [])
  );
  const [activePaletteId, setActivePaletteId] = useState(
    start.paletteId ?? initialPalette?.id ?? "paper"
  );
  const [assets, setAssets] = useState<GraphicsAsset[]>(config.assets);
  const [manualChecks, setManualChecks] = useState<BrandCheck[]>([
    {
      id: "hero-composition",
      label: "Hero prüfen",
      pass: false,
    },
  ]);
  const [lastCheckResults, setLastCheckResults] = useState<
    SiteCheckResult[] | null
  >(null);
  const [activeSkillIds, setActiveSkillIds] = useState<string[]>([]);
  const [versions, setVersions] = useState<SkillVersion[]>([]);
  const [activeVersionId, setActiveVersionId] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedPairing = useMemo(
    () => pairings.find((p) => p.id === selectedFontId) ?? null,
    [pairings, selectedFontId]
  );

  useEffect(() => {
    const families = pairings.flatMap((p) => p.googleFamilies ?? []);
    ensureGoogleFonts([...new Set(families)]);
  }, [pairings]);

  useEffect(() => {
    applyInspectorOpen(open);
    return () => clearInspectorHost();
  }, [open]);

  useEffect(() => {
    applyFontToHost(selectedPairing);
  }, [selectedPairing]);

  useEffect(() => {
    applyPaletteToHost(colors);
  }, [colors]);

  useEffect(() => {
    applyScaleToHost({
      spacing: spacingOptions.find((s) => s.id === spacingId),
      radius: radiusOptions.find((r) => r.id === radiusId),
      shadow: shadowOptions.find((s) => s.id === shadowId),
    });
  }, [radiusOptions, shadowOptions, spacingOptions, radiusId, shadowId, spacingId]);

  useEffect(() => {
    applyTypeScaleToHost(typeScaleOptions.find((t) => t.id === typeScaleId));
  }, [typeScaleOptions, typeScaleId]);

  useEffect(() => {
    applyComponentsToHost(selectedComponents);
  }, [selectedComponents]);

  useEffect(() => {
    applyMotionToHost(motionPresets.find((m) => m.id === motionId));
    return () => clearMotionHost();
  }, [motionPresets, motionId]);

  // Surfaced in the Motion tab so "I picked fade-up and nothing moves" has a
  // visible answer instead of reading as a bug.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  if (!enabled) return null;

  function chooseFont(pairing: FontPairing) {
    setSelectedFontId(pairing.id);
    applyFontToHost(pairing);
    onFontSelect?.(pairing);
  }

  function setColor(name: string, hex: string) {
    setColors((prev) =>
      prev.map((c) => (c.name === name ? { ...c, hex } : c))
    );
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex.trim())) {
      applyTokenByName(name, hex.trim());
    }
  }

  function selectPalette(id: string) {
    const palette = palettes.find((p) => p.id === id);
    if (!palette) return;
    setActivePaletteId(id);
    setColors(palette.colors.map((c) => ({ ...c })));
    applyPaletteToHost(palette.colors);
  }

  function applyRecipe(recipe: SkillRecipe) {
    selectPalette(recipe.paletteId);
    const font = pairings.find((p) => p.id === recipe.fontId);
    if (font) chooseFont(font);
    setTypeScaleId(recipe.typeScaleId);
    setSpacingId(recipe.spacingId);
    setRadiusId(recipe.radiusId);
    setShadowId(recipe.shadowId);
    setMotionId(recipe.motionId);
    setSelectedComponents(recipe.components);
  }

  function rebuildVersions() {
    const next: SkillVersion[] = [];
    for (const id of activeSkillIds) {
      const skill = findSkill(id);
      if (!skill || !skillBuildsVersion(skill, surface) || !skill.recipe) continue;
      next.push({ skillId: skill.id, label: skill.name });
    }
    setVersions(next);
    const first = next[0];
    if (!first) {
      setActiveVersionId(null);
      return;
    }
    setActiveVersionId(first.skillId);
    const recipe = findSkill(first.skillId)?.recipe;
    if (recipe) applyRecipe(recipe);
    setMode("skills");
    setOpen(true);
  }

  function showVersion(skillId: string) {
    const recipe = findSkill(skillId)?.recipe;
    if (!recipe) return;
    setActiveVersionId(skillId);
    applyRecipe(recipe);
  }

  function keepVersion() {
    if (!activeVersionId) return;
    const recipe = findSkill(activeVersionId)?.recipe;
    if (recipe) applyRecipe(recipe);
    setVersions([]);
    setActiveVersionId(null);
  }

  function applyCheckFix(fix: CheckFixId) {
    if (fix === "canvas" || fix === "palette") {
      const fallback =
        palettes.find((p) => p.id === "tinte") ??
        palettes.find((p) => p.id !== activePaletteId) ??
        palettes[0];
      if (fallback) selectPalette(fallback.id);
    }
    if (fix === "font") {
      const fallback =
        pairings.find((p) => p.id === "gloock-hanken") ??
        pairings.find((p) => p.origin === "project") ??
        pairings[0];
      if (fallback) chooseFont(fallback);
    }
    if (fix === "motion-none") setMotionId("motion-none");
  }

  function pushCopy(rewrite: CopyRewrite) {
    applyCopyToHost(rewrite);
    onCopyApply?.(rewrite);
  }

  function changeRewrite(id: string, patch: Partial<CopyRewrite>) {
    setRewrites((rows) => {
      const next = rows.map((r) => (r.id === id ? { ...r, ...patch } : r));
      const row = next.find((r) => r.id === id);
      if (row && patch.after !== undefined) {
        if (copyTimer.current) clearTimeout(copyTimer.current);
        copyTimer.current = setTimeout(() => pushCopy(row), 180);
      }
      return next;
    });
  }

  function collectDecisions(): LabDecisions {
    const activePalette = palettes.find((p) => p.id === activePaletteId);
    return {
      projectName: config.projectName,
      preset: start.preset,
      brandPremise: config.brandPremise,
      signatureElement: config.signatureElement,
      font: selectedPairing,
      colors,
      palette: activePalette ?? null,
      components: selectedComponents,
      spacing: spacingOptions.find((s) => s.id === spacingId),
      radius: radiusOptions.find((r) => r.id === radiusId),
      shadow: shadowOptions.find((s) => s.id === shadowId),
      typeScale: typeScaleOptions.find((t) => t.id === typeScaleId),
      motion: motionPresets.find((m) => m.id === motionId),
      usesKitPalette: KIT_PALETTE_IDS.has(activePaletteId),
      usesKitFont: selectedFontId ? KIT_FONT_IDS.has(selectedFontId) : false,
      copyRewrites: rewrites,
      checkResults: lastCheckResults ?? undefined,
    };
  }

  /** What the Check scan cannot read off the DOM. */
  const checkContext: CheckContext = {
    paletteId: activePaletteId,
    fontId: selectedFontId ?? undefined,
    isKitPalette:
      KIT_PALETTE_IDS.has(activePaletteId) &&
      !config.palettes?.some((p) => p.id === activePaletteId),
    isKitFont:
      Boolean(selectedFontId && KIT_FONT_IDS.has(selectedFontId)) &&
      !config.fontPairings?.some((p) => p.id === selectedFontId),
    presetId: start.preset?.id ?? null,
    signatureElement: config.signatureElement,
    brandPremise: config.brandPremise,
    hasDefaultsRationale: Boolean(config.recommended?.why?.trim()),
  };

  async function saveToDesignMd() {
    const decisions = collectDecisions();
    const markdown = buildDesignMdSnippet(decisions);
    try {
      await navigator.clipboard?.writeText(markdown);
      setSaveStatus("Kopiert.");
    } catch {
      setSaveStatus("Kopieren ging nicht. Text steht in der Konsole.");
      console.info(markdown);
    }
    onSave?.(decisions, markdown);
  }

  return (
    <div className="dl-root" data-open={open ? "true" : "false"}>
      {open ? (
        <LabShell
          config={config}
          palettes={palettes}
          mode={mode}
          onMode={(m) => {
            if (m === "website") setOpen(false);
            else setMode(m);
          }}
          onClose={() => setOpen(false)}
          sample={sample}
          onSampleChange={setSample}
          selectedFontId={selectedFontId}
          compareFontId={compareFontId}
          onChooseFont={chooseFont}
          onCompareFont={setCompareFontId}
          colors={colors}
          activePaletteId={activePaletteId}
          onSelectPalette={selectPalette}
          selectedComponents={selectedComponents}
          onSelectComponent={(group, id) =>
            setSelectedComponents((s) => ({ ...s, [group]: id }))
          }
          onSelectColor={setColor}
          preset={start.preset}
          spacingOptions={spacingOptions}
          radiusOptions={radiusOptions}
          shadowOptions={shadowOptions}
          typeScaleOptions={typeScaleOptions}
          spacingId={spacingId}
          radiusId={radiusId}
          shadowId={shadowId}
          typeScaleId={typeScaleId}
          onSelectTypeScale={setTypeScaleId}
          motionPresets={motionPresets}
          motionId={motionId}
          onSelectMotion={setMotionId}
          reducedMotion={reducedMotion}
          previewStripOpen={previewStripOpen}
          onTogglePreviewStrip={() => setPreviewStripOpen((v) => !v)}
          onSelectScale={(kind, id) => {
            if (kind === "spacing") setSpacingId(id);
            if (kind === "radius") setRadiusId(id);
            if (kind === "shadow") setShadowId(id);
          }}
          assets={assets}
          onAssetPathChange={(id, path) =>
            setAssets((rows) =>
              rows.map((a) =>
                a.id === id
                  ? {
                      ...a,
                      path,
                      status: path ? "wip" : a.status,
                    }
                  : a
              )
            )
          }
          onApplyAsset={(id) => {
            const asset = assets.find((a) => a.id === id);
            if (!asset?.path) return;
            applyAssetToHost(id, asset.path);
            setAssets((rows) =>
              rows.map((a) => (a.id === id ? { ...a, status: "done" } : a))
            );
          }}
          rewrites={rewrites}
          onChangeRewrite={changeRewrite}
          onApplyAfter={pushCopy}
          manualChecks={manualChecks}
          onToggleManual={(id) =>
            setManualChecks((rows) =>
              rows.map((c) => (c.id === id ? { ...c, pass: !c.pass } : c))
            )
          }
          checkContext={checkContext}
          onCheckComplete={setLastCheckResults}
          onCheckFix={applyCheckFix}
          onSave={saveToDesignMd}
          saveStatus={saveStatus}
          activeSkillIds={activeSkillIds}
          onToggleSkill={(id) =>
            setActiveSkillIds((rows) =>
              rows.includes(id) ? rows.filter((x) => x !== id) : [...rows, id]
            )
          }
          onRebuild={rebuildVersions}
          versions={versions}
          activeVersionId={activeVersionId}
          onShowVersion={showVersion}
          onKeepVersion={keepVersion}
          surface={surface}
        />
      ) : (
        <button
          type="button"
          className="dl-reopen"
          aria-label="Design Lab öffnen"
          onClick={() => {
            setMode("system");
            setOpen(true);
          }}
        >
          Design Lab
        </button>
      )}
      {previewStripOpen ? (
        <ComponentPreviewStrip onClose={() => setPreviewStripOpen(false)} />
      ) : null}
    </div>
  );
}

export default DesignLab;
