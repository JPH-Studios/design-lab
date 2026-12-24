import type { DesignLabConfig } from "../types";

type Props = { config: DesignLabConfig };

export function WebsitePage({ config }: Props) {
  const sections = config.sections?.length
    ? config.sections
    : config.rhythm.map((label, i) => ({
        id: `r-${i}`,
        label,
        anchor: undefined as string | undefined,
        job: "Eine Aufgabe",
      }));

  return (
    <div className="dl-page">
      <header className="dl-page-header">
        <h2>Website</h2>
        <p>Aufbau der Seite.</p>
      </header>

      <p className="dl-status">
        Website · {config.routeLabel ?? "/"} · {config.projectName}
      </p>

      <section className="dl-card">
        <h3 className="dl-h3">Ablauf</h3>
        <div className="dl-timeline">
          {config.rhythm.map((step, i) => (
            <span key={step}>
              {i > 0 ? <i>→ </i> : null}
              {step}
            </span>
          ))}
        </div>
        <p className="dl-muted">Eine Section, eine Aufgabe.</p>
      </section>

      <section className="dl-card">
        <h3 className="dl-h3">Sections</h3>
        <div className="dl-grid-2">
          {sections.map((s) => (
            <article key={s.id} className="dl-card" style={{ margin: 0 }}>
              <h4 className="dl-h4">{s.label}</h4>
              <p className="dl-muted">{s.job}</p>
              {s.anchor ? (
                <a className="dl-btn dl-btn-ghost" href={s.anchor}>
                  Springen
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="dl-card">
        <h3 className="dl-h3">Marke</h3>
        <p className="dl-muted">Ohne Logo noch erkennbar.</p>
        {(config.brandChecks ?? []).map((c) => (
          <label key={c.id} className="dl-check">
            <input type="checkbox" checked={!!c.pass} readOnly />
            <span>
              <strong>{c.label}</strong>
              {c.note ? <div className="dl-muted">{c.note}</div> : null}
            </span>
          </label>
        ))}
      </section>

      <section className="dl-card">
        <h3 className="dl-h3">Aufbau</h3>
        <ul className="dl-list">
          <li>Hero ist eine Komposition</li>
          <li>Kein Lila-Verlauf</li>
          <li>Keine drei gleichen Karten</li>
          <li>Ein klarer Knopf</li>
        </ul>
      </section>
    </div>
  );
}
