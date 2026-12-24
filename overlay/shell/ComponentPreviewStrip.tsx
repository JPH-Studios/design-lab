import { useState } from "react";
import { createPortal } from "react-dom";

/**
 * A strip of real host components, rendered into the page.
 *
 * These are genuine `.btn` / `.card` / `.site-nav` / `.site-form` nodes, not
 * Lab-styled imitations, so they inherit `host-tokens.css` and react to
 * `data-button` / `data-card` / `data-nav` / `data-login` exactly like the
 * site does. That makes a variant visible even on a page that owns none of
 * those hooks — KELLER 19 renders its Spielplan as a table on purpose, and
 * should not have to grow fake cards just to preview card styles.
 *
 * Excluded from `scanHostBindings` and from the Check scan via
 * `.dl-preview-strip`, so it never inflates the counts it exists to explain.
 */
export function ComponentPreviewStrip({ onClose }: { onClose: () => void }) {
  // Lazy initializer rather than an effect: the portal target is known at
  // first render on the client, and the Lab only ever mounts in DEV in a
  // browser. The typeof guard keeps it safe if the tree is ever rendered on
  // a server.
  const [host] = useState<HTMLElement | null>(() =>
    typeof document === "undefined" ? null : document.body
  );

  if (!host) return null;

  return createPortal(
    <aside className="dl-preview-strip" aria-label="Komponenten-Vorschau">
      <header className="dl-preview-strip-head">
        <strong>Komponenten-Vorschau</strong>
        <span>
          Echte Host-Elemente. Gehören nicht zur Seite und zählen in keinem Scan
          mit.
        </span>
        <button type="button" className="btn" onClick={onClose}>
          Schließen
        </button>
      </header>

      <div className="dl-preview-strip-grid">
        <section>
          <h4>Button</h4>
          <button type="button" className="btn">
            Primary action
          </button>
        </section>

        <section>
          <h4>Card</h4>
          <div className="card">
            <strong>40</strong>
            <p>Plätze im Gewölbe. Keine Reservierung.</p>
          </div>
        </section>

        <section>
          <h4>Nav</h4>
          <div className="site-nav">
            <strong className="brand">Marke</strong>
            <ul className="site-nav-links">
              <li>
                <a href="#dl-preview">Eins</a>
              </li>
              <li>
                <a href="#dl-preview">Zwei</a>
              </li>
            </ul>
            <button type="button" className="btn">
              CTA
            </button>
          </div>
        </section>

        <section>
          <h4>Form</h4>
          <form className="site-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="dl-preview-email">Email</label>
            <input id="dl-preview-email" type="email" placeholder="du@beispiel.at" />
            <label className="field-password" htmlFor="dl-preview-pw">
              Passwort
            </label>
            <input
              id="dl-preview-pw"
              className="field-password"
              type="password"
              placeholder="••••••••"
            />
            <button type="submit" className="btn">
              Absenden
            </button>
          </form>
        </section>
      </div>
    </aside>,
    host
  );
}

export default ComponentPreviewStrip;
