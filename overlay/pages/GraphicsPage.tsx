import { useMemo, useState, type ReactNode } from "react";
import { Collapsible } from "../shell/Collapsible";
import { mergeFontCatalog } from "../data/fontCatalog";
import { mergeAllFonts } from "../data/allFonts";
import { searchFonts } from "../data/searchFontCatalog";
import { INSPIRATION_RULE, INSPIRATION_SOURCES } from "../data/inspiration";
import type {
  DesignLabConfig,
  FontPairing,
  GraphicsAsset,
  IndustryPreset,
  MotionPreset,
} from "../types";

type Props = {
  config: DesignLabConfig;
  preset?: IndustryPreset | null;
  motionPresets: MotionPreset[];
  motionId?: string;
  onSelectMotion?: (id: string) => void;
  reducedMotion?: boolean;
  sample: string;
  onSampleChange: (v: string) => void;
  selectedFontId: string | null;
  compareFontId: string | null;
  onChooseFont: (p: FontPairing) => void;
  onCompareFont: (id: string | null) => void;
  onSelectColor?: (name: string, hex: string) => void;
  assets: GraphicsAsset[];
  onAssetPathChange: (id: string, path: string) => void;
  onApplyAsset: (id: string) => void;
};

function FontGroup({
  title,
  hint,
  pairings,
  renderCard,
  collapsible,
}: {
  title: string;
  hint: string;
  pairings: FontPairing[];
  renderCard: (p: FontPairing) => ReactNode;
  collapsible?: boolean;
}) {
  if (!pairings.length) return null;
  const body = <div className="dl-grid-2">{pairings.map(renderCard)}</div>;
  if (collapsible) {
    return (
      <Collapsible
        title={title}
        hint={hint}
        badge={<span className="dl-badge">{pairings.length}</span>}
      >
        {body}
      </Collapsible>
    );
  }
  return (
    <section className="dl-card">
      <h3 className="dl-h3">{title}</h3>
      <p className="dl-muted">{hint}</p>
      {body}
    </section>
  );
}

export function GraphicsPage({
  config,
  preset,
  motionPresets,
  motionId,
  onSelectMotion,
  reducedMotion,
  sample,
  onSampleChange,
  selectedFontId,
  compareFontId,
  onChooseFont,
  onCompareFont,
  onSelectColor,
  assets,
  onAssetPathChange,
  onApplyAsset,
}: Props) {
  const pairings = useMemo(
    () => mergeFontCatalog(config.fontPairings),
    [config.fontPairings]
  );
  const allPairings = useMemo(
    () => mergeAllFonts(config.fontPairings),
    [config.fontPairings]
  );
  const [section, setSection] = useState<
    "fonts" | "palette" | "assets" | "motion" | "inspiration"
  >("fonts");
  const [fontQuery, setFontQuery] = useState("");
  const searchHits = useMemo(
    () => searchFonts(fontQuery, allPairings),
    [fontQuery, allPairings]
  );

  const selected = allPairings.find((p) => p.id === selectedFontId);
  const compare = allPairings.find((p) => p.id === compareFontId);

  const recommendedFontId = config.recommended?.fontId ?? preset?.fontId;
  const alternateFontId = preset?.alternateFontId;
  const projectPairings = pairings.filter((p) => p.origin === "project");
  const kitPairings = pairings.filter((p) => p.origin !== "project");

  function card(p: FontPairing) {
    const active = p.id === selectedFontId;
    const isRecommended = recommendedFontId === p.id;
    return (
      <article
        key={p.id}
        className="dl-card"
        data-recommended={isRecommended ? "true" : "false"}
        data-active={active ? "true" : "false"}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
            alignItems: "center",
          }}
        >
          <h4 className="dl-h4">{p.label}</h4>
          <span className="dl-tag-row">
            {isRecommended ? (
              <span className="dl-badge dl-badge-rec">Für diese Site</span>
            ) : null}
            {alternateFontId === p.id ? (
              <span className="dl-badge">Gegenvorschlag</span>
            ) : null}
            {p.selfHost ? (
              <span className="dl-badge">Self-host</span>
            ) : (
              <span className="dl-badge">Lädt sofort</span>
            )}
          </span>
        </header>
        <p className="dl-muted">
          {p.display} + {p.body}
        </p>
        <div className="dl-preview-stage">
          <p
            className="dl-font-preview-display"
            style={{ fontFamily: p.displayStack }}
          >
            {sample}
          </p>
          <p
            className="dl-font-preview-body"
            style={{ fontFamily: p.bodyStack }}
          >
            {sample}
          </p>
        </div>
        {p.selfHost ? (
          <p className="dl-warn-note">
            Selbst hosten.{" "}
            {p.foundryUrl ? (
              <a href={p.foundryUrl} target="_blank" rel="noreferrer">
                Dateien
              </a>
            ) : null}
          </p>
        ) : null}
        <p className="dl-muted">
          {p.selfHost ? "Lizenz prüfen · selbst hosten" : "OFL · lädt sofort"}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            type="button"
            className="dl-btn dl-btn-primary"
            onClick={() => onChooseFont(p)}
          >
            {active ? "Gewählt" : "Wählen"}
          </button>
          <button
            type="button"
            className="dl-btn"
            onClick={() => onCompareFont(compareFontId === p.id ? null : p.id)}
          >
            {compareFontId === p.id ? "Vergleich aus" : "Vergleich"}
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="dl-page">
      <header className="dl-page-header">
        <h2>Graphics</h2>
        <p>Schrift, Farbe, Bild, Motion.</p>
      </header>

      <div className="dl-chips" style={{ listStyle: "none" }}>
        {(
          [
            ["fonts", "Fonts"],
            ["palette", "Palette"],
            ["assets", "Bilder"],
            ["motion", "Motion"],
            ["inspiration", "Inspiration"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="dl-btn"
            data-locked={section === id ? "true" : undefined}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {section === "fonts" ? (
        <>
          <section className="dl-card">
            <label className="dl-label">
              Beispieltext
              <textarea
                value={sample}
                onChange={(e) => onSampleChange(e.target.value)}
                rows={3}
              />
            </label>
          </section>

          <section className="dl-card">
            <label className="dl-label">
              Schrift suchen
              <input
                className="dl-field"
                type="search"
                value={fontQuery}
                placeholder="Suchen"
                onChange={(e) => setFontQuery(e.target.value)}
              />
            </label>
            <p className="dl-muted">Mehr Pairings. Kit bleibt bei zwölf.</p>
          </section>

          {fontQuery.trim() ? (
            <FontGroup
              title="Suchtreffer"
              hint="Lizenz und Laden."
              pairings={searchHits}
              renderCard={card}
            />
          ) : null}

          {selected || compare ? (
            <section className="dl-card">
              <h3 className="dl-h3">Vergleich</h3>
              <div className="dl-grid-2">
                {selected ? (
                  <div className="dl-preview-stage">
                    <span className="dl-badge">Gewählt</span>
                    <p
                      className="dl-font-preview-display"
                      style={{ fontFamily: selected.displayStack }}
                    >
                      {sample}
                    </p>
                    <p
                      className="dl-font-preview-body"
                      style={{ fontFamily: selected.bodyStack }}
                    >
                      {sample}
                    </p>
                  </div>
                ) : null}
                {compare ? (
                  <div className="dl-preview-stage">
                    <span className="dl-chip">Vergleich</span>
                    <p
                      className="dl-font-preview-display"
                      style={{ fontFamily: compare.displayStack }}
                    >
                      {sample}
                    </p>
                    <p
                      className="dl-font-preview-body"
                      style={{ fontFamily: compare.bodyStack }}
                    >
                      {sample}
                    </p>
                  </div>
                ) : (
                  <p className="dl-muted">Zweites Pairing wählen.</p>
                )}
              </div>
            </section>
          ) : null}

          {projectPairings.length ? (
            <FontGroup
              title="Für diese Site"
              hint="Eigene Pairings."
              pairings={projectPairings}
              renderCard={card}
            />
          ) : (
            <section className="dl-card dl-nudge">
              <h3 className="dl-h3">Kein eigenes Pairing</h3>
              <p className="dl-muted">Eigene Schriften in die Config.</p>
            </section>
          )}

          <FontGroup
            title="Kit-Katalog"
            collapsible={projectPairings.length > 0}
            hint="Zwölf Pairings."
            pairings={kitPairings}
            renderCard={card}
          />
        </>
      ) : null}

      {section === "palette" ? (
        <section className="dl-card">
          <h3 className="dl-h3">Palette</h3>
          <p className="dl-muted">Feintuning unter System.</p>
          <div className="dl-swatches">
            {config.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                className="dl-swatch"
                onClick={() => onSelectColor?.(c.name, c.hex)}
              >
                <span style={{ background: c.hex }} />
                <em>{c.name}</em>
                <code>{c.hex}</code>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {section === "assets" ? (
        <section className="dl-card">
          <h3 className="dl-h3">Bilder</h3>
          <p className="dl-muted">Pfad setzen, dann auf die Seite.</p>
          <div className="dl-grid-2">
            {assets.map((a) => (
              <article key={a.id} className="dl-card">
                <h4 className="dl-h4">{a.role}</h4>
                <span
                  className={
                    a.status === "done"
                      ? "dl-chip dl-chip-ok"
                      : a.status === "wip"
                        ? "dl-chip"
                        : "dl-chip dl-chip-bad"
                  }
                >
                  {a.status}
                </span>
                {a.notes ? <p className="dl-muted">{a.notes}</p> : null}
                <label className="dl-label">
                  Pfad / URL
                  <input
                    className="dl-field"
                    type="text"
                    value={a.path ?? ""}
                    placeholder={`/images/${a.id}.jpg`}
                    onChange={(e) => onAssetPathChange(a.id, e.target.value)}
                  />
                </label>
                {a.path ? (
                  <div
                    className="dl-asset-preview"
                    style={{ backgroundImage: `url("${a.path}")` }}
                  />
                ) : null}
                <button
                  type="button"
                  className="dl-btn dl-btn-primary"
                  disabled={!a.path}
                  onClick={() => onApplyAsset(a.id)}
                >
                  Auf die Seite
                </button>
              </article>
            ))}
          </div>
          <div className="dl-grid-2" style={{ marginTop: 12 }}>
            <div>
              <h3 className="dl-h3">Do</h3>
              <ul className="dl-list">
                {config.constructionRules.do.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="dl-h3">Don&apos;t</h3>
              <ul className="dl-list">
                {config.constructionRules.dont.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {section === "inspiration" ? (
        <section className="dl-card">
          <h3 className="dl-h3">Inspiration</h3>
          <p className="dl-muted">{INSPIRATION_RULE}</p>
          <ul className="dl-list">
            {INSPIRATION_SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
                {" — "}
                {s.use}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {section === "motion" ? (
        <>
          <section className="dl-card">
            <h3 className="dl-h3">Bewegung</h3>
            <p className="dl-muted">Eine Bewegung, live auf der Seite.</p>
            {reducedMotion ? (
              <p className="dl-warn-note">
                System steht auf weniger Bewegung. Die Seite bleibt still.
              </p>
            ) : null}
            <div className="dl-grid-2">
              {motionPresets.map((m) => {
                const active = m.id === motionId;
                const recommended =
                  (config.recommended?.motionId ?? preset?.motionId) === m.id;
                return (
                  <article
                    key={m.id}
                    className="dl-card"
                    data-active={active ? "true" : "false"}
                  >
                    <header
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 8,
                        alignItems: "center",
                      }}
                    >
                      <h4 className="dl-h4">{m.label}</h4>
                      {recommended ? (
                        <span className="dl-badge dl-badge-rec">
                          Für diese Site
                        </span>
                      ) : null}
                    </header>
                    {m.note ? <p className="dl-muted">{m.note}</p> : null}
                    <button
                      type="button"
                      className="dl-btn dl-btn-primary"
                      onClick={() => onSelectMotion?.(m.id)}
                    >
                      {active ? "Aktiv" : "Wählen"}
                    </button>
                  </article>
                );
              })}
            </div>
            <p className="dl-muted">Einblendung einmal, nicht bei jedem Scroll.</p>
          </section>

          {config.motionNotes.length ? (
            <section className="dl-card">
              <h3 className="dl-h3">Notizen aus DESIGN.md</h3>
              <ul className="dl-list">
                {config.motionNotes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
