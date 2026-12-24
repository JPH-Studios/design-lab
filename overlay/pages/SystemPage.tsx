import { useEffect, useState, type ReactNode } from "react";
import { Collapsible } from "../shell/Collapsible";
import {
  GROUP_FOR_VARIANT,
  scanHostBindings,
  scanSections,
  type HostBindings,
  type SectionBinding,
} from "../lib/scanHostBindings";
import {
  ALL_COMPONENT_VARIANTS,
  DEFAULT_RADII,
  DEFAULT_SHADOWS,
  DEFAULT_SPACING,
  DEFAULT_TYPE_SCALES,
} from "../data/componentPresets";
import type {
  BrandPalette,
  ColorToken,
  ComponentVariant,
  DesignLabConfig,
  IndustryPreset,
  ScaleOption,
  TypeScaleOption,
} from "../types";

function normalizeHex(hex: string): string {
  const h = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(h)) return h;
  if (/^#[0-9a-fA-F]{3}$/.test(h)) {
    const r = h[1];
    const g = h[2];
    const b = h[3];
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return "#f3f1eb";
}

type Props = {
  config: DesignLabConfig;
  palettes: BrandPalette[];
  colors: ColorToken[];
  selected: {
    button?: string;
    card?: string;
    login?: string;
    nav?: string;
  };
  preset?: IndustryPreset | null;
  spacingOptions?: ScaleOption[];
  radiusOptions?: ScaleOption[];
  shadowOptions?: ScaleOption[];
  typeScaleOptions?: TypeScaleOption[];
  spacingId?: string;
  radiusId?: string;
  shadowId?: string;
  typeScaleId?: string;
  activePaletteId?: string;
  onSelectComponent: (group: ComponentVariant["group"], id: string) => void;
  onSelectScale: (
    kind: "spacing" | "radius" | "shadow",
    id: string
  ) => void;
  onSelectTypeScale?: (id: string) => void;
  onSelectColor?: (name: string, hex: string) => void;
  onSelectPalette?: (paletteId: string) => void;
  previewStripOpen?: boolean;
  onTogglePreviewStrip?: () => void;
};

function ThemeCard({
  palette,
  active,
  recommended,
  onSelect,
}: {
  palette: BrandPalette;
  active: boolean;
  recommended?: boolean;
  onSelect: () => void;
}) {
  // Full swatch row, not just three, so the muted and line tones are visible
  // before you commit — those are where contrast usually goes wrong.
  const order = ["Paper", "Surface", "Line", "Muted", "Ink", "Accent"];
  const swatches = order
    .map((name) => palette.colors.find((c) => c.name === name))
    .filter(Boolean) as { name: string; hex: string }[];

  return (
    <button
      type="button"
      className="dl-theme-card"
      data-active={active ? "true" : "false"}
      onClick={onSelect}
    >
      <div className="dl-theme-swatches" aria-hidden>
        {swatches.map((c) => (
          <span key={c.name} style={{ background: c.hex }} title={`${c.name} ${c.hex}`} />
        ))}
      </div>
      <strong>{palette.label}</strong>
      {palette.cliche ? (
        <p className="dl-warn-note">Häufiger Look</p>
      ) : null}
      <span className="dl-tag-row">
        {recommended ? (
          <span className="dl-badge dl-badge-rec">Für diese Site</span>
        ) : null}
        {palette.origin === "project" ? (
          <span className="dl-badge">Projekt</span>
        ) : null}
        {active ? <span className="dl-badge">Aktiv</span> : null}
      </span>
    </button>
  );
}

function TypeScaleCard({
  scale,
  active,
  recommended,
  onSelect,
}: {
  scale: TypeScaleOption;
  active: boolean;
  recommended?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className="dl-card dl-typescale-card"
      data-active={active ? "true" : "false"}
      onClick={onSelect}
    >
      <header style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <strong>{scale.label}</strong>
        {recommended ? (
          <span className="dl-badge dl-badge-rec">Für diese Site</span>
        ) : null}
      </header>
      <p
        className="dl-typescale-demo"
        style={{
          fontFamily: "var(--dl-font-display, inherit)",
          fontSize: `calc(${scale.displaySize} * 0.34)`,
          fontWeight: scale.displayWeight as never,
          letterSpacing: scale.displayTracking,
          lineHeight: scale.displayLeading,
        }}
      >
        Überschrift
      </p>
      <p
        className="dl-muted"
        style={{
          fontFamily: "var(--dl-font-body, inherit)",
          fontSize: scale.bodySize,
          lineHeight: scale.bodyLeading,
          maxWidth: scale.measure,
        }}
      >
        Fließtext
      </p>
      <code className="dl-muted">
        {scale.displaySize} · {scale.displayWeight} · {scale.measure}
      </code>
    </button>
  );
}

function OptionRow({
  options,
  selectedId,
  recommendedId,
  onSelect,
}: {
  options: ScaleOption[];
  selectedId?: string;
  recommendedId?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="dl-grid-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          className="dl-card"
          data-active={selectedId === o.id ? "true" : "false"}
          onClick={() => onSelect(o.id)}
        >
          <header
            style={{ display: "flex", justifyContent: "space-between", gap: 8 }}
          >
            <strong>{o.label}</strong>
            {recommendedId === o.id ? (
              <span className="dl-badge dl-badge-rec">Empfohlen</span>
            ) : null}
          </header>
          <code className="dl-muted">{o.value}</code>
        </button>
      ))}
    </div>
  );
}

function ButtonDemo({ id }: { id: string }) {
  const map: Record<string, string> = {
    "btn-solid": "dl-demo-btn dl-demo-btn-solid",
    "btn-outline": "dl-demo-btn dl-demo-btn-outline",
    "btn-ghost": "dl-demo-btn dl-demo-btn-ghost",
    "btn-text": "dl-demo-btn dl-demo-btn-text",
    "btn-soft": "dl-demo-btn dl-demo-btn-soft",
    "btn-wide": "dl-demo-btn dl-demo-btn-solid dl-demo-btn-wide",
    "btn-accent": "dl-demo-btn dl-demo-btn-accent",
    "btn-pill": "dl-demo-btn dl-demo-btn-solid dl-demo-btn-pill",
  };
  return (
    <div className="dl-variant-preview" data-fill={id === "btn-wide" ? "true" : undefined}>
      <button type="button" className={map[id] ?? map["btn-solid"]}>
        Primary action
      </button>
    </div>
  );
}

function CardDemo({ id }: { id: string }) {
  if (id === "card-bordered") {
    return (
      <div className="dl-demo-card-bordered">
        <h4 className="dl-h4">Bordered container</h4>
        <p className="dl-muted">Only when interaction needs a box.</p>
      </div>
    );
  }
  if (id === "card-split") {
    return (
      <div className="dl-demo-card-split">
        <div className="dl-media" />
        <div>
          <h4 className="dl-h4">Split media</h4>
          <p className="dl-muted">One story, not three tiles.</p>
        </div>
      </div>
    );
  }
  if (id === "card-list") {
    return (
      <div className="dl-demo-card-list">
        <div>First concrete point</div>
        <div>Second concrete point</div>
        <div>Third, only if needed</div>
      </div>
    );
  }
  if (id === "card-quote") {
    return (
      <blockquote className="dl-demo-card-quote">
        Vierzig Klappstühle, kein Foyer.
        <cite className="dl-muted">Echtes Zitat, oder gar keins.</cite>
      </blockquote>
    );
  }
  if (id === "card-stat") {
    return (
      <div className="dl-demo-card-stat">
        <strong>40</strong>
        <p className="dl-muted">Plätze. Belegbar, sonst weglassen.</p>
      </div>
    );
  }
  if (id === "card-inset") {
    return (
      <div className="dl-demo-card-inset">
        <h4 className="dl-h4">Eingelassen</h4>
        <p className="dl-muted">Vertieft statt erhoben. Kein Schweben.</p>
      </div>
    );
  }
  return (
    <div className="dl-demo-card-editorial">
      <h4>Editorial block</h4>
      <p className="dl-muted">Title + body. No fake card chrome.</p>
    </div>
  );
}

function LoginDemo({ id }: { id: string }) {
  const fields = (
    <div className="dl-demo-form">
      <label>
        Email
        <input type="email" placeholder="you@example.com" readOnly />
      </label>
      {id !== "login-inline" ? (
        <label>
          Password
          <input type="password" placeholder="••••••••" readOnly />
        </label>
      ) : null}
      <button type="button" className="dl-demo-btn dl-demo-btn-solid">
        {id === "login-inline" ? "Join waitlist" : "Sign in"}
      </button>
    </div>
  );
  if (id === "login-split") {
    return (
      <div className="dl-demo-login-split">
        <div className="dl-media" />
        {fields}
      </div>
    );
  }
  return fields;
}

function NavDemo({ id }: { id: string }) {
  const links = (
    <nav>
      <span>Programm</span>
      <span>Raum</span>
    </nav>
  );
  if (id === "nav-mark") {
    return (
      <div className="dl-demo-nav">
        <strong>Marke</strong>
      </div>
    );
  }
  if (id === "nav-minimal") {
    return (
      <div className="dl-demo-nav" data-nav-demo="minimal">
        <strong>Marke</strong>
        {links}
      </div>
    );
  }
  if (id === "nav-centered") {
    return (
      <div className="dl-demo-nav" data-nav-demo="centered">
        <strong>Marke</strong>
        {links}
      </div>
    );
  }
  if (id === "nav-stacked") {
    return (
      <div className="dl-demo-nav" data-nav-demo="stacked">
        <strong>Marke</strong>
        {links}
      </div>
    );
  }
  if (id === "nav-underline") {
    return (
      <div className="dl-demo-nav" data-nav-demo="underline">
        <strong>M A R K E</strong>
        {links}
      </div>
    );
  }
  if (id === "nav-blur") {
    return (
      <div className="dl-demo-nav" data-nav-demo="blur">
        <strong>Marke</strong>
        {links}
        <span className="dl-chip">sticky</span>
      </div>
    );
  }
  return (
    <div className="dl-demo-nav">
      <strong>Marke</strong>
      <button type="button" className="dl-demo-btn dl-demo-btn-solid">
        Join
      </button>
    </div>
  );
}

function VariantGallery({
  title,
  group,
  variants,
  selectedId,
  onSelect,
  renderPreview,
  bindings,
  onOpenPreview,
  defaultOpen,
}: {
  title: string;
  group: ComponentVariant["group"];
  variants: ComponentVariant[];
  selectedId?: string;
  onSelect: (group: ComponentVariant["group"], id: string) => void;
  renderPreview: (id: string) => ReactNode;
  bindings?: HostBindings | null;
  onOpenPreview?: () => void;
  defaultOpen?: boolean;
}) {
  const list = variants.filter((v) => v.group === group);
  const bindingGroup = GROUP_FOR_VARIANT[group];
  const binding = bindings?.groups.find((b) => b.group === bindingGroup);
  const dead = binding ? binding.count === 0 : false;

  return (
    <Collapsible
      title={title}
      defaultOpen={defaultOpen}
      tone={dead ? "warn" : undefined}
      badge={
        binding ? (
          <span className={dead ? "dl-badge dl-badge-fail" : "dl-badge"}>
            {binding.count}× <code>{binding.selector}</code>
          </span>
        ) : null
      }
    >
      {dead && binding ? (
        <p className="dl-warn-note">
          <strong>Wirkt auf dieser Seite nicht.</strong> Es gibt kein{" "}
          <code>{binding.selector}</code> im Host-DOM, also greifen diese
          Varianten nirgends. {binding.hint}{" "}
          {onOpenPreview ? (
            <button
              type="button"
              className="dl-btn dl-btn-inline"
              onClick={onOpenPreview}
            >
              Vorschau-Leiste öffnen
            </button>
          ) : null}
        </p>
      ) : null}
      <div className="dl-grid-2">
        {list.map((v) => (
          <article
            key={v.id}
            className="dl-card"
            data-active={selectedId === v.id ? "true" : "false"}
          >
            <header
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <h4 className="dl-h4">{v.label}</h4>
              {selectedId === v.id ? (
                <span className="dl-badge">Aktiv</span>
              ) : null}
            </header>
            <div className="dl-preview-stage">{renderPreview(v.id)}</div>
            <button
              type="button"
              className="dl-btn"
              onClick={() => onSelect(group, v.id)}
            >
              {selectedId === v.id ? "Gewählt" : "Wählen"}
            </button>
          </article>
        ))}
      </div>
    </Collapsible>
  );
}

function SectionsPanel({ sections }: { sections: SectionBinding[] }) {
  if (!sections.length) return null;
  const missing = sections.filter((s) => !s.present);
  return (
    <Collapsible
      title="Seite / Sections"
      defaultOpen={missing.length > 0}
      tone={missing.length ? "warn" : undefined}
      badge={
        <span className="dl-badge">
          {sections.length - missing.length}/{sections.length} im DOM
        </span>
      }
      hint="Aus config.sections. Zeigt pro Abschnitt, welche Haken drin sind — also woran Copy, Bilder und Komponenten hier überhaupt greifen können."
    >
      <ul className="dl-section-list">
        {sections.map((s) => (
          <li key={s.id} data-missing={s.present ? "false" : "true"}>
            <div className="dl-section-head">
              <strong>{s.label}</strong>
              <code>{s.anchor ?? `#${s.id}`}</code>
              {!s.present ? (
                <span className="dl-badge dl-badge-fail">nicht gefunden</span>
              ) : null}
            </div>
            <p className="dl-muted">{s.job}</p>
            {s.present ? (
              <p className="dl-muted dl-section-hooks">
                {s.copyIds.length
                  ? `data-copy-id: ${s.copyIds.join(", ")}`
                  : "kein data-copy-id"}
                {" · "}
                {s.assetIds.length
                  ? `data-asset-id: ${s.assetIds.join(", ")}`
                  : "kein data-asset-id"}
                {" · "}
                {s.buttons}× .btn · {s.cards}× .card
              </p>
            ) : (
              <p className="dl-warn-note">
                Kein Element mit <code>id=&quot;{(s.anchor ?? `#${s.id}`).replace(/^#/, "")}&quot;</code>.
                Entweder die Section fehlt noch, oder der Anker in
                <code> config.sections</code> stimmt nicht mit dem Markup überein.
              </p>
            )}
          </li>
        ))}
      </ul>
    </Collapsible>
  );
}

function BindingsPanel({
  bindings,
  onRescan,
  previewOpen,
  onTogglePreview,
}: {
  bindings: HostBindings | null;
  onRescan: () => void;
  previewOpen?: boolean;
  onTogglePreview?: () => void;
}) {
  if (!bindings) return null;
  const missing = bindings.groups.filter((g) => g.count === 0);

  return (
    <section className="dl-card dl-bindings">
      <header
        style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center", flexWrap: "wrap" }}
      >
        <h3 className="dl-h3">Auf dieser Seite</h3>
        <span style={{ display: "flex", gap: 8 }}>
          {onTogglePreview ? (
            <button type="button" className="dl-btn" onClick={onTogglePreview}>
              {previewOpen ? "Vorschau aus" : "Vorschau"}
            </button>
          ) : null}
          <button type="button" className="dl-btn" onClick={onRescan}>
            Neu zählen
          </button>
        </span>
      </header>

      <p className="dl-muted">0 heißt: kein Haken auf der Seite.</p>

      <ul className="dl-binding-list">
        {bindings.groups.map((b) => (
          <li key={b.group} data-empty={b.count === 0 ? "true" : "false"}>
            <span className="dl-binding-count">{b.count}</span>
            <span>
              <strong>{b.label}</strong> <code>{b.selector}</code>
              {b.detail.length ? (
                <span className="dl-muted">
                  {" "}
                  ·{" "}
                  {b.detail
                    .map((d) => `${d.count}× ${d.selector}`)
                    .join(" · ")}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>

      {missing.length ? (
        <p className="dl-warn-note">
          {missing.map((m) => m.label).join(", ")} ohne Wirkung.
        </p>
      ) : (
        <p className="dl-muted">Alle Haken da.</p>
      )}
    </section>
  );
}

const SECTIONS = [
  ["themes", "Themes"],
  ["colors", "Farben"],
  ["type", "Typo-Skala"],
  ["scale", "Skalierung"],
  ["components", "Komponenten"],
] as const;

export function SystemPage({
  config,
  palettes,
  colors,
  selected,
  preset,
  spacingOptions,
  radiusOptions,
  shadowOptions,
  typeScaleOptions,
  spacingId,
  radiusId,
  shadowId,
  typeScaleId,
  activePaletteId,
  onSelectComponent,
  onSelectScale,
  onSelectTypeScale,
  onSelectColor,
  onSelectPalette,
  previewStripOpen,
  onTogglePreviewStrip,
}: Props) {
  const [section, setSection] =
    useState<(typeof SECTIONS)[number][0]>("themes");
  const [bindings, setBindings] = useState<HostBindings | null>(null);
  const [sections, setSections] = useState<SectionBinding[]>([]);

  /**
   * Re-count whenever the Komponenten tab opens or the strip is toggled.
   *
   * Counting happens in an animation frame rather than synchronously: the
   * preview strip is portaled into the host, so its nodes only exist after
   * React has committed. Counting in the same tick would read the DOM as it
   * was before the toggle and report a number that contradicts the screen.
   */
  useEffect(() => {
    if (section !== "components") return;
    const frame = requestAnimationFrame(() => {
      setBindings(scanHostBindings());
      setSections(scanSections(config.sections ?? []));
    });
    return () => cancelAnimationFrame(frame);
  }, [section, previewStripOpen, config.sections]);
  const variants = config.componentVariants?.length
    ? config.componentVariants
    : ALL_COMPONENT_VARIANTS;
  const spacing = spacingOptions ?? config.spacingOptions ?? DEFAULT_SPACING;
  const radii = radiusOptions ?? config.radiusOptions ?? DEFAULT_RADII;
  const shadows = shadowOptions ?? config.shadowOptions ?? DEFAULT_SHADOWS;
  const typeScales =
    typeScaleOptions ?? config.typeScaleOptions ?? DEFAULT_TYPE_SCALES;

  const recommendedPaletteId =
    config.recommended?.paletteId ?? preset?.paletteId;
  const recommendedTypeScaleId =
    config.recommended?.typeScaleId ?? preset?.typeScaleId;

  const projectPalettes = palettes.filter((p) => p.origin === "project");
  const kitPalettes = palettes.filter((p) => p.origin !== "project");

  return (
    <div className="dl-page">
      <header className="dl-page-header">
        <h2>System</h2>
        <p>Farbe, Schrift, Abstand, Bausteine.</p>
      </header>

      {preset ? (
        <section className="dl-card dl-preset-banner">
          <header style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <h3 className="dl-h3">Hypothese: {preset.label}</h3>
            <span className="dl-badge dl-badge-rec">Preset</span>
          </header>
          <p className="dl-muted">Startpunkt, kein Ergebnis.</p>
        </section>
      ) : (
        <section className="dl-card dl-nudge">
          <h3 className="dl-h3">Kein Preset</h3>
          <p className="dl-muted">industry oder brief in der Config setzen.</p>
        </section>
      )}

      <nav className="dl-subtabs" aria-label="System sections">
        {SECTIONS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="dl-subtab"
            data-active={section === id ? "true" : "false"}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {section === "themes" ? (
        <>
          {projectPalettes.length ? (
            <section className="dl-card">
              <h3 className="dl-h3">Für diese Site</h3>
              <div className="dl-theme-grid">
                {projectPalettes.map((p) => (
                  <ThemeCard
                    key={p.id}
                    palette={p}
                    active={activePaletteId === p.id}
                    recommended={recommendedPaletteId === p.id}
                    onSelect={() => onSelectPalette?.(p.id)}
                  />
                ))}
              </div>
            </section>
          ) : (
            <section className="dl-card dl-nudge">
              <h3 className="dl-h3">Keine eigene Palette</h3>
              <p className="dl-muted">Kit-Themes. Eigene Töne in die Config.</p>
            </section>
          )}

          <section className="dl-card">
            <h3 className="dl-h3">
              {projectPalettes.length ? "Kit-Katalog" : "Site-Themes"}
            </h3>
            <p className="dl-muted">Wechselt die ganze Seite.</p>
            <div className="dl-theme-grid">
              {kitPalettes.map((p) => (
                <ThemeCard
                  key={p.id}
                  palette={p}
                  active={activePaletteId === p.id}
                  recommended={recommendedPaletteId === p.id}
                  onSelect={() => onSelectPalette?.(p.id)}
                />
              ))}
            </div>
          </section>
        </>
      ) : null}

      {section === "type" ? (
        <section className="dl-card">
          <h3 className="dl-h3">Typo-Skala</h3>
          <p className="dl-muted">Größe und Zeilenbreite.</p>
          <div className="dl-grid-2">
            {typeScales.map((t) => (
              <TypeScaleCard
                key={t.id}
                scale={t}
                active={typeScaleId === t.id}
                recommended={recommendedTypeScaleId === t.id}
                onSelect={() => onSelectTypeScale?.(t.id)}
              />
            ))}
          </div>
        </section>
      ) : null}

      {section === "colors" ? (
        <section className="dl-card">
          <h3 className="dl-h3">Farben bearbeiten</h3>
          <p className="dl-muted">Sofort auf der Seite.</p>
          <div className="dl-color-editors">
            {colors.map((c) => (
              <label key={c.name} className="dl-color-row">
                <span
                  className="dl-color-swatch"
                  style={{ background: c.hex }}
                  aria-hidden
                />
                <span className="dl-color-name">{c.name}</span>
                <input
                  type="color"
                  value={normalizeHex(c.hex)}
                  onChange={(e) => onSelectColor?.(c.name, e.target.value)}
                  aria-label={`${c.name} color`}
                />
                <input
                  type="text"
                  className="dl-field"
                  value={c.hex}
                  onChange={(e) => onSelectColor?.(c.name, e.target.value.trim())}
                  spellCheck={false}
                />
              </label>
            ))}
          </div>
        </section>
      ) : null}

      {section === "scale" ? (
        <>
          <Collapsible
            title="Abstände"
            defaultOpen
            badge={
              <span className="dl-badge">
                {spacing.find((o) => o.id === spacingId)?.label ?? "—"}
              </span>
            }
          >
            <OptionRow
              options={spacing}
              selectedId={spacingId}
              recommendedId={config.selectedSpacingId}
              onSelect={(id) => onSelectScale("spacing", id)}
            />
          </Collapsible>
          <Collapsible
            title="Ecken (Radius)"
            badge={
              <span className="dl-badge">
                {radii.find((o) => o.id === radiusId)?.label ?? "—"}
              </span>
            }
          >
            <OptionRow
              options={radii}
              selectedId={radiusId}
              recommendedId={config.selectedRadiusId}
              onSelect={(id) => onSelectScale("radius", id)}
            />
          </Collapsible>
          <Collapsible
            title="Schatten"
            badge={
              <span className="dl-badge">
                {shadows.find((o) => o.id === shadowId)?.label ?? "—"}
              </span>
            }
          >
            <OptionRow
              options={shadows}
              selectedId={shadowId}
              recommendedId={config.selectedShadowId}
              onSelect={(id) => onSelectScale("shadow", id)}
            />
          </Collapsible>
        </>
      ) : null}

      {section === "components" ? (
        <>
          <BindingsPanel
            bindings={bindings}
            onRescan={() => {
              setBindings(scanHostBindings());
              setSections(scanSections(config.sections ?? []));
            }}
            previewOpen={previewStripOpen}
            onTogglePreview={onTogglePreviewStrip}
          />
          <SectionsPanel sections={sections} />
          <VariantGallery
            title="Buttons"
            group="button"
            variants={variants}
            selectedId={selected.button}
            onSelect={onSelectComponent}
            renderPreview={(id) => <ButtonDemo id={id} />}
            bindings={bindings}
            onOpenPreview={onTogglePreviewStrip}
            defaultOpen
          />
          <VariantGallery
            title="Cards"
            group="card"
            variants={variants}
            selectedId={selected.card}
            onSelect={onSelectComponent}
            renderPreview={(id) => <CardDemo id={id} />}
            bindings={bindings}
            onOpenPreview={onTogglePreviewStrip}
          />
          <VariantGallery
            title="Navigation"
            group="nav"
            variants={variants}
            selectedId={selected.nav}
            onSelect={onSelectComponent}
            renderPreview={(id) => <NavDemo id={id} />}
            bindings={bindings}
            onOpenPreview={onTogglePreviewStrip}
          />
          <VariantGallery
            title="Formulare"
            group="login"
            variants={variants}
            selectedId={selected.login}
            onSelect={onSelectComponent}
            renderPreview={(id) => <LoginDemo id={id} />}
            bindings={bindings}
            onOpenPreview={onTogglePreviewStrip}
          />
          <section className="dl-grid-2">
            <div className="dl-card">
              <h3 className="dl-h3">Do</h3>
              <ul className="dl-list">
                {config.doList.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="dl-card">
              <h3 className="dl-h3">Don&apos;t</h3>
              <ul className="dl-list">
                {config.dontList.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : null}

      <section className="dl-card">
        <h3 className="dl-h3">Referenzen</h3>
        <ul className="dl-list">
          {config.references.map((r) => (
            <li key={r.title}>
              <strong>{r.title}</strong>
              {r.url ? (
                <>
                  {" "}
                  ·{" "}
                  <a href={r.url} target="_blank" rel="noreferrer">
                    öffnen
                  </a>
                </>
              ) : null}
              <div className="dl-muted">{r.borrow}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
