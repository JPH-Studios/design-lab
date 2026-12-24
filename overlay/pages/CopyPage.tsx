import { useMemo, useState } from "react";
import { AI_WRITING_PATTERNS } from "../data/aiWritingPatterns";
import { COPY_PRINCIPLES, COPY_SOURCES } from "../data/copyPrinciples";
import { scanForSlop, uniquePatternLabels } from "../lib/slopScanner";
import type { CopyRewrite, DesignLabConfig } from "../types";

type Props = {
  config: DesignLabConfig;
  rewrites: CopyRewrite[];
  onChangeRewrite: (id: string, patch: Partial<CopyRewrite>) => void;
  onApplyAfter?: (rewrite: CopyRewrite) => void;
};

export function CopyPage({
  config,
  rewrites,
  onChangeRewrite,
  onApplyAfter,
}: Props) {
  const [activeSection, setActiveSection] = useState(rewrites[0]?.id ?? "");
  const [showPatterns, setShowPatterns] = useState(false);
  const active = rewrites.find((r) => r.id === activeSection) ?? rewrites[0];

  const beforeScan = useMemo(
    () => scanForSlop(active?.before ?? ""),
    [active?.before]
  );
  const afterScan = useMemo(
    () => scanForSlop(active?.after ?? ""),
    [active?.after]
  );

  return (
    <div className="dl-page">
      <header className="dl-page-header">
        <h2>Copy</h2>
        <p>Text auf der Seite.</p>
      </header>

      <section className="dl-card">
        <h3 className="dl-h3">Before → After</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          {rewrites.map((r) => (
            <button
              key={r.id}
              type="button"
              className="dl-btn"
              data-locked={active?.id === r.id ? "true" : undefined}
              onClick={() => setActiveSection(r.id)}
            >
              {r.section}
            </button>
          ))}
        </div>

        {active ? (
          <>
            <div className="dl-score">
              <strong>Before: {beforeScan.flagCount}</strong>
              <strong>After: {afterScan.flagCount}</strong>
              <span
                className={
                  afterScan.flagCount < beforeScan.flagCount
                    ? "dl-chip dl-chip-ok"
                    : "dl-chip"
                }
              >
                {afterScan.flagCount < beforeScan.flagCount
                  ? "Weniger Treffer"
                  : "After prüfen"}
              </span>
            </div>
            {beforeScan.hits.length ? (
              <p className="dl-muted">
                Before: {uniquePatternLabels(beforeScan.hits).join(", ")}
              </p>
            ) : null}
            {afterScan.hits.length ? (
              <p className="dl-muted">
                After: {uniquePatternLabels(afterScan.hits).join(", ")}
              </p>
            ) : (
              <p className="dl-muted">After: sauber.</p>
            )}

            <div className="dl-grid-2">
              <label className="dl-label">
                Before
                <textarea
                  value={active.before}
                  onChange={(e) =>
                    onChangeRewrite(active.id, { before: e.target.value })
                  }
                  rows={6}
                />
              </label>
              <label className="dl-label">
                After
                <textarea
                  value={active.after}
                  onChange={(e) =>
                    onChangeRewrite(active.id, { after: e.target.value })
                  }
                  rows={6}
                />
              </label>
            </div>
            <label className="dl-label">
              Warum besser
              <textarea
                value={active.why}
                onChange={(e) =>
                  onChangeRewrite(active.id, { why: e.target.value })
                }
                rows={2}
              />
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                type="button"
                className="dl-btn dl-btn-primary"
                onClick={() => onApplyAfter?.(active)}
              >
                Auf die Seite
              </button>
              <button
                type="button"
                className="dl-btn"
                onClick={() =>
                  onChangeRewrite(active.id, {
                    before: config.copyRewrites.find((r) => r.id === active.id)
                      ?.before,
                    after: config.copyRewrites.find((r) => r.id === active.id)
                      ?.after,
                    why: config.copyRewrites.find((r) => r.id === active.id)?.why,
                  })
                }
              >
                Reset
              </button>
            </div>
          </>
        ) : (
          <p className="dl-muted">Kein Text in der Config.</p>
        )}
      </section>

      <section className="dl-card">
        <h3 className="dl-h3">Prinzipien</h3>
        {COPY_PRINCIPLES.map((p) => (
          <p key={p.id} style={{ margin: "0 0 8px" }}>
            <strong>{p.title}.</strong> {p.body}
          </p>
        ))}
      </section>

      <section className="dl-card">
        <h3 className="dl-h3">Quellen</h3>
        {COPY_SOURCES.map((s) => (
          <p key={s.id} className="dl-muted" style={{ margin: "0 0 6px" }}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.title}
            </a>
          </p>
        ))}
      </section>

      <section className="dl-card">
        <button
          type="button"
          className="dl-btn"
          onClick={() => setShowPatterns((v) => !v)}
        >
          {showPatterns
            ? "Muster schließen"
            : "Muster"}
        </button>
        {showPatterns ? (
          <div className="dl-grid-2" style={{ marginTop: 12 }}>
            {AI_WRITING_PATTERNS.map((p) => (
              <article key={p.id} className="dl-card">
                <h4 className="dl-h4">{p.label}</h4>
                <p className="dl-muted">{p.problem}</p>
                <a href={p.sourceUrl} target="_blank" rel="noreferrer">
                  {p.sourceLabel}
                </a>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
