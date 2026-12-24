import type { ReactNode } from "react";

/**
 * Built on `<details>` rather than a useState toggle, so keyboard, screen
 * readers and in-page find all work without us reimplementing them.
 */
export function Collapsible({
  title,
  badge,
  hint,
  defaultOpen = false,
  tone,
  children,
}: {
  title: string;
  /** Short status shown on the right of the summary row. */
  badge?: ReactNode;
  hint?: string;
  defaultOpen?: boolean;
  /** "warn" marks a group that cannot affect the live site. */
  tone?: "warn";
  children: ReactNode;
}) {
  return (
    <details className="dl-collapsible" data-tone={tone} open={defaultOpen}>
      <summary className="dl-collapsible-summary">
        <span className="dl-collapsible-title">{title}</span>
        {badge ? <span className="dl-collapsible-badge">{badge}</span> : null}
      </summary>
      <div className="dl-collapsible-body">
        {hint ? <p className="dl-muted">{hint}</p> : null}
        {children}
      </div>
    </details>
  );
}

export default Collapsible;
