/**
 * Counts the host hooks the Lab writes against.
 *
 * Why this exists: the Lab applies component variants by setting
 * `html[data-card="…"]`, and the CSS behind that only matches `.card`. A site
 * that never uses `.card` — KELLER 19 renders its Spielplan as a real
 * `<table>` — gets a Lab where clicking Card variants changes nothing at all,
 * with no explanation. Silent no-op reads as a broken Lab.
 *
 * So: count what is actually on the page, show it, and say plainly which
 * groups cannot do anything here.
 */

export type BindingGroup = "button" | "card" | "nav" | "form";

export type BindingCount = {
  group: BindingGroup;
  label: string;
  selector: string;
  count: number;
  /** Extra hooks that specific variants depend on. */
  detail: { label: string; selector: string; count: number }[];
  /** What the user should do when count is 0. */
  hint: string;
};

export type HostBindings = {
  scannedAt: number;
  groups: BindingCount[];
  missing: BindingGroup[];
};

/** Lab chrome and the DEV preview strip are not the site. */
const EXCLUDED = ".dl-root, .dl-preview-strip";

export function countOutsideLab(selector: string): number {
  if (typeof document === "undefined") return 0;
  let nodes: Element[];
  try {
    nodes = Array.from(document.querySelectorAll(selector));
  } catch {
    return 0;
  }
  const excluded = Array.from(document.querySelectorAll(EXCLUDED));
  return nodes.filter((n) => !excluded.some((e) => e.contains(n))).length;
}

export function scanHostBindings(): HostBindings {
  const groups: BindingCount[] = [
    {
      group: "button",
      label: "Buttons",
      selector: ".btn",
      count: countOutsideLab(".btn"),
      detail: [],
      hint:
        'Gib deinen Buttons und CTA-Links className="btn". Ohne das greifen die Button-Varianten nirgends.',
    },
    {
      group: "card",
      label: "Cards",
      selector: ".card",
      count: countOutsideLab(".card"),
      detail: [],
      hint:
        'Diese Seite hat keine .card. Das ist oft richtig — eine Tabelle oder eine Liste ist als Signature besser als ein Card-Raster. Dann sind die Card-Varianten hier nur ein Katalog, und die Vorschau-Leiste zeigt, wie sie aussähen.',
    },
    {
      group: "nav",
      label: "Navigation",
      selector: ".site-nav",
      count: countOutsideLab(".site-nav"),
      detail: [
        {
          label: "Links in der Nav",
          selector: ".site-nav-links",
          count: countOutsideLab(".site-nav-links"),
        },
        {
          label: "Button in der Nav",
          selector: ".site-nav .btn",
          count: countOutsideLab(".site-nav .btn"),
        },
      ],
      hint:
        'Gib dem Nav-Container className="site-nav" und der Link-Liste className="site-nav-links".',
    },
    {
      group: "form",
      label: "Formulare",
      selector: ".site-form",
      count: countOutsideLab(".site-form"),
      detail: [],
      hint:
        'Kein .site-form auf der Seite. Wenn die Site kein Formular hat, ist das in Ordnung — die Login-Varianten bleiben dann ohne Wirkung.',
    },
  ];

  return {
    scannedAt: Date.now(),
    groups,
    missing: groups.filter((g) => g.count === 0).map((g) => g.group),
  };
}

export type SectionBinding = {
  id: string;
  label: string;
  anchor?: string;
  job: string;
  /** Does an element with this anchor / id exist on the page? */
  present: boolean;
  copyIds: string[];
  assetIds: string[];
  buttons: number;
  cards: number;
};

/**
 * Match each section declared in DESIGN.md against what is actually rendered,
 * and report the hooks inside it. Turns "the Lab does nothing here" into a
 * per-section answer instead of a page-wide guess.
 */
export function scanSections(
  sections: { id: string; label: string; anchor?: string; job: string }[]
): SectionBinding[] {
  if (typeof document === "undefined") return [];
  const lab = document.querySelectorAll(".dl-root, .dl-preview-strip");
  const inLab = (el: Element) =>
    Array.from(lab).some((l) => l.contains(el));

  return sections.map((section) => {
    const domId = (section.anchor ?? `#${section.id}`).replace(/^#/, "");
    let el: Element | null = null;
    try {
      el = document.getElementById(domId);
    } catch {
      el = null;
    }
    if (el && inLab(el)) el = null;

    const within = <T extends Element>(sel: string): T[] =>
      el ? Array.from(el.querySelectorAll<T>(sel)) : [];

    return {
      id: section.id,
      label: section.label,
      anchor: section.anchor,
      job: section.job,
      present: Boolean(el),
      copyIds: within("[data-copy-id]").map(
        (n) => n.getAttribute("data-copy-id") ?? "?"
      ),
      assetIds: within("[data-asset-id]").map(
        (n) => n.getAttribute("data-asset-id") ?? "?"
      ),
      buttons: within(".btn").length,
      cards: within(".card").length,
    };
  });
}

/** Which variant group depends on which binding. */
export const GROUP_FOR_VARIANT: Record<string, BindingGroup> = {
  button: "button",
  card: "card",
  nav: "nav",
  login: "form",
};
