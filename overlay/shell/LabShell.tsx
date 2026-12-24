import { useEffect, useState } from "react";
import type {
  BrandCheck,
  BrandPalette,
  ColorToken,
  DesignLabConfig,
  GraphicsAsset,
  IndustryPreset,
  LabMode,
  MotionPreset,
  ScaleOption,
  TypeScaleOption,
} from "../types";
import { WebsitePage } from "../pages/WebsitePage";
import { SystemPage } from "../pages/SystemPage";
import { GraphicsPage } from "../pages/GraphicsPage";
import { CopyPage } from "../pages/CopyPage";
import { CheckPage } from "../pages/CheckPage";
import { SkillsPage, type SkillVersion } from "../pages/SkillsPage";
import type { CopyRewrite, FontPairing } from "../types";
import type { CheckContext, CheckFixId, SiteCheckResult } from "../lib/runSiteChecks";
import "./lab-shell.css";

const MODES: { id: LabMode; label: string }[] = [
  { id: "website", label: "Website" },
  { id: "skills", label: "Skills" },
  { id: "system", label: "System" },
  { id: "graphics", label: "Graphics" },
  { id: "copy", label: "Copy" },
  { id: "check", label: "Check" },
];

type Props = {
  config: DesignLabConfig;
  palettes: BrandPalette[];
  mode: LabMode;
  onMode: (m: LabMode) => void;
  onClose: () => void;
  sample: string;
  onSampleChange: (v: string) => void;
  selectedFontId: string | null;
  compareFontId: string | null;
  onChooseFont: (p: FontPairing) => void;
  onCompareFont: (id: string | null) => void;
  colors: ColorToken[];
  activePaletteId?: string;
  onSelectPalette?: (id: string) => void;
  selectedComponents: {
    button?: string;
    card?: string;
    login?: string;
    nav?: string;
  };
  onSelectComponent: (
    group: "button" | "card" | "login" | "nav",
    id: string
  ) => void;
  preset?: IndustryPreset | null;
  spacingOptions: ScaleOption[];
  radiusOptions: ScaleOption[];
  shadowOptions: ScaleOption[];
  typeScaleOptions: TypeScaleOption[];
  spacingId?: string;
  radiusId?: string;
  shadowId?: string;
  typeScaleId?: string;
  onSelectTypeScale: (id: string) => void;
  motionPresets: MotionPreset[];
  motionId?: string;
  onSelectMotion: (id: string) => void;
  reducedMotion?: boolean;
  previewStripOpen?: boolean;
  onTogglePreviewStrip?: () => void;
  onSelectScale: (kind: "spacing" | "radius" | "shadow", id: string) => void;
  onSelectColor?: (name: string, hex: string) => void;
  assets: GraphicsAsset[];
  onAssetPathChange: (id: string, path: string) => void;
  onApplyAsset: (id: string) => void;
  rewrites: CopyRewrite[];
  onChangeRewrite: (id: string, patch: Partial<CopyRewrite>) => void;
  onApplyAfter?: (rewrite: CopyRewrite) => void;
  manualChecks: BrandCheck[];
  onToggleManual: (id: string) => void;
  checkContext?: CheckContext;
  onCheckComplete?: (results: SiteCheckResult[]) => void;
  onCheckFix?: (fix: CheckFixId) => void;
  onSave: () => Promise<void> | void;
  saveStatus?: string;
  activeSkillIds: string[];
  onToggleSkill: (id: string) => void;
  onRebuild: () => void;
  versions: SkillVersion[];
  activeVersionId: string | null;
  onShowVersion: (skillId: string) => void;
  onKeepVersion: () => void;
  surface?: "site" | "app";
};

export function LabShell(props: Props) {
  const { config, mode, onMode, onClose } = props;
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function save() {
    setSaving(true);
    try {
      await props.onSave();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="dl-shell" role="dialog" aria-modal="true" aria-label="Design Lab">
      <header className="dl-topbar">
        <div className="dl-topbar-left">
          <p className="dl-kicker">{config.projectName}</p>
          <nav className="dl-tabs" aria-label="Lab">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className="dl-tab"
                data-active={mode === m.id ? "true" : "false"}
                onClick={() => {
                  if (m.id === "website") onClose();
                  else onMode(m.id);
                }}
              >
                {m.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="dl-topbar-actions">
          <button
            type="button"
            className="dl-btn dl-btn-primary"
            onClick={save}
            disabled={saving}
          >
            {saving ? "Speichern…" : "Speichern"}
          </button>
          <button type="button" className="dl-btn dl-btn-ghost" onClick={onClose}>
            Schließen
          </button>
        </div>
      </header>

      <p className="dl-save-hint">
        {props.saveStatus || "Live auf der Seite. Speichern schreibt DESIGN.md."}
      </p>

      {props.versions.length ? (
        <div className="dl-version-bar">
          {props.versions.map((v) => (
            <button
              key={v.skillId}
              type="button"
              className="dl-btn"
              data-locked={props.activeVersionId === v.skillId ? "true" : undefined}
              onClick={() => props.onShowVersion(v.skillId)}
            >
              {v.label}
            </button>
          ))}
          <button
            type="button"
            className="dl-btn dl-btn-primary"
            onClick={props.onKeepVersion}
            disabled={!props.activeVersionId}
          >
            Behalten
          </button>
        </div>
      ) : null}

      <main className="dl-main">
        {mode === "website" ? <WebsitePage config={config} /> : null}
        {mode === "skills" ? (
          <SkillsPage
            activeIds={props.activeSkillIds}
            onToggle={props.onToggleSkill}
            onRebuild={props.onRebuild}
            versions={props.versions}
            activeVersionId={props.activeVersionId}
            onShowVersion={props.onShowVersion}
            onKeepVersion={props.onKeepVersion}
            surface={props.surface}
          />
        ) : null}
        {mode === "system" ? (
          <SystemPage
            config={config}
            palettes={props.palettes}
            colors={props.colors}
            selected={props.selectedComponents}
            preset={props.preset}
            spacingOptions={props.spacingOptions}
            radiusOptions={props.radiusOptions}
            shadowOptions={props.shadowOptions}
            typeScaleOptions={props.typeScaleOptions}
            spacingId={props.spacingId}
            radiusId={props.radiusId}
            shadowId={props.shadowId}
            typeScaleId={props.typeScaleId}
            activePaletteId={props.activePaletteId}
            onSelectComponent={props.onSelectComponent}
            onSelectScale={props.onSelectScale}
            onSelectTypeScale={props.onSelectTypeScale}
            previewStripOpen={props.previewStripOpen}
            onTogglePreviewStrip={props.onTogglePreviewStrip}
            onSelectColor={props.onSelectColor}
            onSelectPalette={props.onSelectPalette}
          />
        ) : null}
        {mode === "graphics" ? (
          <GraphicsPage
            config={{ ...config, colors: props.colors }}
            sample={props.sample}
            onSampleChange={props.onSampleChange}
            preset={props.preset}
            motionPresets={props.motionPresets}
            motionId={props.motionId}
            onSelectMotion={props.onSelectMotion}
            reducedMotion={props.reducedMotion}
            selectedFontId={props.selectedFontId}
            compareFontId={props.compareFontId}
            onChooseFont={props.onChooseFont}
            onCompareFont={props.onCompareFont}
            onSelectColor={props.onSelectColor}
            assets={props.assets}
            onAssetPathChange={props.onAssetPathChange}
            onApplyAsset={props.onApplyAsset}
          />
        ) : null}
        {mode === "copy" ? (
          <CopyPage
            config={config}
            rewrites={props.rewrites}
            onChangeRewrite={props.onChangeRewrite}
            onApplyAfter={props.onApplyAfter}
          />
        ) : null}
        {mode === "check" ? (
          <CheckPage
            config={config}
            manualChecks={props.manualChecks}
            onToggleManual={props.onToggleManual}
            checkContext={props.checkContext}
            onScanComplete={props.onCheckComplete}
            onFix={props.onCheckFix}
          />
        ) : null}
      </main>
    </div>
  );
}

export { MODES };
