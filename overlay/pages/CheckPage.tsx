import { useState } from "react";
import { Collapsible } from "../shell/Collapsible";
import type { BrandCheck, DesignLabConfig } from "../types";
import {
  MANUAL_CHECK_IDS,
  runSiteChecks,
  type CheckContext,
  type CheckFixId,
  type SiteCheckResult,
} from "../lib/runSiteChecks";

const DEFAULT_MANUAL: BrandCheck[] = [
  {
    id: "hero-composition",
    label: "Hero prüfen",
    pass: false,
  },
];

type Props = {
  config: DesignLabConfig;
  manualChecks: BrandCheck[];
  onToggleManual: (id: string) => void;
  checkContext?: CheckContext;
  onScanComplete?: (results: SiteCheckResult[]) => void;
  onFix?: (fix: CheckFixId) => void;
};

/**
 * Nineteen flat rows is a wall. Grouped by what the reader is actually
 * deciding about, with failures opening themselves so nothing important hides
 * behind a closed summary.
 */
const CHECK_GROUPS: { id: string; label: string; ids: string[] }[] = [
  {
    id: "contrast",
    label: "Kontrast & Grund",
    ids: ["contrast", "contrast-muted", "contrast-accent", "canvas-tint"],
  },
  {
    id: "wiring",
    label: "Verdrahtung",
    ids: ["token-bridge"],
  },
  {
    id: "a11y",
    label: "Bedienbarkeit",
    ids: ["focus", "labels", "hit"],
  },
  {
    id: "copy",
    label: "Copy",
    ids: ["slop-copy", "stock-words", "em-dash", "fake-proof"],
  },
  {
    id: "layout",
    label: "Layout & Look",
    ids: [
      "ai-font",
      "purple-slop",
      "three-cards",
      "adjacent-layout",
      "accent-rare",
      "gradient-text",
      "glass",
      "glow",
      "pill-kicker",
      "emoji-headline",
      "space-instrument",
      "scroll-fade",
    ],
  },
  {
    id: "decision",
    label: "Entscheidungen",
    ids: ["kit-defaults", "signature"],
  },
];

function worstStatus(rows: SiteCheckResult[]): SiteCheckResult["status"] {
  if (rows.some((r) => r.status === "fail")) return "fail";
  if (rows.some((r) => r.status === "warn")) return "warn";
  return "pass";
}

function StatusBadge({ status }: { status: SiteCheckResult["status"] }) {
  const label =
    status === "pass" ? "OK" : status === "fail" ? "Fail" : "Warn";
  return (
    <span className={`dl-badge dl-badge-${status}`} data-status={status}>
      {label}
    </span>
  );
}

export function CheckPage({
  manualChecks,
  onToggleManual,
  checkContext,
  onScanComplete,
  onFix,
}: Props) {
  const [results, setResults] = useState<SiteCheckResult[] | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scannedAt, setScannedAt] = useState<string | null>(null);

  const manual = manualChecks.length ? manualChecks : DEFAULT_MANUAL;
  const auto = results?.filter((r) => !r.manual) ?? [];
  const passCount = auto.filter((r) => r.status === "pass").length;

  function runScan() {
    setScanning(true);
    try {
      const next = runSiteChecks(checkContext);
      setResults(next);
      onScanComplete?.(next);
      setScannedAt(new Date().toLocaleTimeString());
    } finally {
      setScanning(false);
    }
  }

  return (
    <div className="dl-page">
      <header className="dl-page-header">
        <h2>Check</h2>
        <p>Scannt die Seite.</p>
      </header>

      <section className="dl-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h3 className="dl-h3">Scan</h3>
            <p className="dl-muted">
              {results
                ? `${passCount}/${auto.length} OK`
                : "Noch nicht geprüft."}
              {scannedAt ? ` · ${scannedAt}` : null}
            </p>
          </div>
          <button
            type="button"
            className="dl-btn dl-btn-primary"
            onClick={runScan}
            disabled={scanning}
          >
            {scanning ? "Prüfe…" : "Prüfen"}
          </button>
        </div>

        {results ? (
          <div className="dl-check-groups">
            {CHECK_GROUPS.map((g) => {
              const rows = results.filter((r) => g.ids.includes(r.id));
              if (!rows.length) return null;
              const worst = worstStatus(rows);
              const failed = rows.filter((r) => r.status !== "pass").length;
              return (
                <Collapsible
                  key={g.id}
                  title={g.label}
                  defaultOpen={worst !== "pass"}
                  tone={worst === "fail" ? "warn" : undefined}
                  badge={
                    <span className="dl-tag-row">
                      <StatusBadge status={worst} />
                      <span className="dl-muted">
                        {rows.length - failed}/{rows.length} OK
                      </span>
                    </span>
                  }
                >
                  <ul className="dl-check-results">
                    {rows.map((r) => (
                      <li
                        key={r.id}
                        className="dl-check-result"
                        data-status={r.status}
                      >
                        <StatusBadge status={r.status} />
                        <div>
                          <strong>{r.label}</strong>
                          {r.status !== "pass" ? (
                            <p className="dl-muted">{r.detail}</p>
                          ) : null}
                          <CheckActions result={r} onFix={onFix} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </Collapsible>
              );
            })}

            {(() => {
              const known = new Set(CHECK_GROUPS.flatMap((g) => g.ids));
              const rest = results.filter((r) => !known.has(r.id));
              if (!rest.length) return null;
              return (
                <Collapsible title="Weitere" defaultOpen>
                  <ul className="dl-check-results">
                    {rest.map((r) => (
                      <li
                        key={r.id}
                        className="dl-check-result"
                        data-status={r.status}
                      >
                        <StatusBadge status={r.status} />
                        <div>
                          <strong>{r.label}</strong>
                          {r.status !== "pass" ? (
                            <p className="dl-muted">{r.detail}</p>
                          ) : null}
                          <CheckActions result={r} onFix={onFix} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </Collapsible>
              );
            })()}
          </div>
        ) : (
          <p className="dl-muted" style={{ marginTop: 12 }}>
            Prüfen startet den Scan.
          </p>
        )}
      </section>

      <section className="dl-card">
        <h3 className="dl-h3">Selbst prüfen</h3>
        {manual.map((c) => (
          <label key={c.id} className="dl-check">
            <input
              type="checkbox"
              checked={!!c.pass}
              onChange={() => onToggleManual(c.id)}
            />
            <span>
              <strong>{c.label}</strong>
              {c.note ? <div className="dl-muted">{c.note}</div> : null}
            </span>
          </label>
        ))}
      </section>
    </div>
  );
}

function showHit(selector: string) {
  document
    .querySelectorAll("[data-dl-hit]")
    .forEach((n) => n.removeAttribute("data-dl-hit"));
  const nodes = Array.from(document.querySelectorAll(selector)).filter(
    (el) => !el.closest(".dl-root, .dl-preview-strip")
  );
  const first = nodes[0] as HTMLElement | undefined;
  if (!first) return;
  for (const node of nodes) node.setAttribute("data-dl-hit", "true");
  first.scrollIntoView({ behavior: "smooth", block: "center" });
}

function CheckActions({
  result,
  onFix,
}: {
  result: SiteCheckResult;
  onFix?: (fix: CheckFixId) => void;
}) {
  if (result.status === "pass") return null;
  if (!result.selector && !result.fix) return null;
  return (
    <div className="dl-check-actions">
      {result.selector ? (
        <button
          type="button"
          className="dl-btn"
          onClick={() => showHit(result.selector!)}
        >
          Zeigen
        </button>
      ) : null}
      {result.fix && onFix ? (
        <button
          type="button"
          className="dl-btn dl-btn-primary"
          onClick={() => onFix(result.fix!)}
        >
          Richten
        </button>
      ) : null}
    </div>
  );
}

export { MANUAL_CHECK_IDS };
