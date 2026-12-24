import { scanForSlop } from "./slopScanner";

export type CheckStatus = "pass" | "fail" | "warn";

export type CheckFixId = "canvas" | "font" | "palette" | "motion-none";

export type SiteCheckResult = {
  id: string;
  label: string;
  status: CheckStatus;
  detail: string;
  manual?: boolean;
  /** CSS selector of the first hit, so Check can scroll to it. */
  selector?: string;
  /** Lab can apply this correction itself. Missing = human decision. */
  fix?: CheckFixId;
};

/**
 * What the Lab knows about this site's decisions. Passed in so the scan can
 * warn about choices no DOM inspection could see — e.g. "you are still on the
 * kit's default theme".
 */
export type CheckContext = {
  paletteId?: string;
  fontId?: string;
  isKitPalette?: boolean;
  isKitFont?: boolean;
  presetId?: string | null;
  signatureElement?: string;
  brandPremise?: string;
  /** True when DESIGN.md / the config explains why kit values were kept. */
  hasDefaultsRationale?: boolean;
};

/**
 * Does the host actually read a Lab variable?
 *
 * Probe rather than guess: write a sentinel onto `<html>`, read the target's
 * computed style, restore. If nothing moved, the element hardcodes its value
 * and every click in the Lab for that control is a silent no-op — which is
 * exactly the bug that made the Typo-Skala tab look broken on a real project.
 */
function probeVar(
  targets: Element[],
  vars: string[],
  sentinel: string,
  read: (cs: CSSStyleDeclaration) => string
): boolean | null {
  if (!targets.length) return null;
  const html = document.documentElement;
  const before = targets.map((t) => read(getComputedStyle(t)));
  const saved = vars.map((v) => [v, html.style.getPropertyValue(v)] as const);
  try {
    for (const v of vars) html.style.setProperty(v, sentinel);
    // Wired if ANY candidate moved. One deliberately hardcoded element — a
    // hero lede at a fixed size, a nav with its own padding — does not mean
    // the token is unused, and failing the whole page on that would train
    // people to ignore this check.
    return targets.some((t, i) => read(getComputedStyle(t)) !== before[i]);
  } finally {
    for (const [v, prev] of saved) {
      if (prev) html.style.setProperty(v, prev);
      else html.style.removeProperty(v);
    }
  }
}

type Rgb = { r: number; g: number; b: number };

function parseHex(input: string): Rgb | null {
  let hex = input.trim();
  if (hex.startsWith("#")) hex = hex.slice(1);
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return null;
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}

function parseColor(input: string): Rgb | null {
  const trimmed = input.trim();
  const hex = parseHex(trimmed);
  if (hex) return hex;
  const rgb = trimmed.match(
    /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/
  );
  if (rgb) {
    return {
      r: Math.round(Number(rgb[1])),
      g: Math.round(Number(rgb[2])),
      b: Math.round(Number(rgb[3])),
    };
  }
  return null;
}

function relativeLuminance(r: number, g: number, b: number): number {
  const srgb = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrastRatio(a: string, b: string): number | null {
  const ca = parseColor(a);
  const cb = parseColor(b);
  if (!ca || !cb) return null;
  const l1 = relativeLuminance(ca.r, ca.g, ca.b);
  const l2 = relativeLuminance(cb.r, cb.g, cb.b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Hue in degrees, saturation 0..1. Used to tell indigo apart from plain blue. */
function hsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === rn) h = 60 * (((gn - bn) / d) % 6);
  else if (max === gn) h = 60 * ((bn - rn) / d + 2);
  else h = 60 * ((rn - gn) / d + 4);
  if (h < 0) h += 360;
  return { h, s, l };
}

function cssVar(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

/**
 * Lab chrome and the DEV component preview strip are not the site. The strip
 * injects real `.btn` / `.card` / `.site-nav` nodes on purpose, so leaving it
 * in would make the Card-O-Calypse and touch-target checks report on the Lab's
 * own furniture.
 */
function outsideLab<T extends Element>(nodes: Iterable<T>): T[] {
  const excluded = Array.from(
    document.querySelectorAll(".dl-root, .dl-preview-strip")
  );
  return Array.from(nodes).filter(
    (el) => !excluded.some((e) => e.contains(el))
  );
}

/**
 * All viewer-facing text, Lab chrome excluded.
 *
 * v1 read only `[data-copy-id]` nodes when any existed, so everything the
 * copy map did not cover — the exact place slop drifts in — went unscanned.
 * Now the whole document is read and the tagged nodes are simply guaranteed
 * to be in it.
 */
function collectVisibleText(): string {
  const root = document.querySelector("main") ?? document.body;
  const clone = root.cloneNode(true) as HTMLElement;
  clone
    .querySelectorAll(".dl-root, .dl-preview-strip, script, style, noscript")
    .forEach((n) => n.remove());
  return clone.textContent ?? "";
}

/**
 * Indigo/violet SaaS gradient, by hue rather than by "is blue-ish".
 *
 * v1 flagged any background whose blue channel dominated, which fired on the
 * kit's own accent `#2438c8` (hue 233, an honest blue). Violet lives roughly
 * 255-300 degrees, so gate on that window plus real saturation.
 */
function isPurpleSlopBackground(bg: string): boolean {
  const lower = bg.toLowerCase();
  if (
    lower.includes("indigo") ||
    lower.includes("violet") ||
    lower.includes("purple") ||
    lower.includes("fuchsia")
  ) {
    return true;
  }
  // Every rgb() triple in the value — a gradient carries several.
  const stops = lower.match(/rgba?\([^)]*\)/g) ?? [];
  return stops.some((stop) => {
    const rgb = parseColor(stop);
    if (!rgb) return false;
    const { h, s, l } = hsl(rgb);
    return h >= 255 && h <= 305 && s > 0.25 && l > 0.15 && l < 0.85;
  });
}

function countSimilarCards(): number {
  const cards = outsideLab(document.querySelectorAll(".card"));
  if (cards.length < 3) return cards.length;
  const freq = new Map<string, number>();
  for (const c of cards) {
    const r = c.getBoundingClientRect();
    const key = `${Math.round(r.width)}x${Math.round(r.height)}`;
    freq.set(key, (freq.get(key) ?? 0) + 1);
  }
  return Math.max(...freq.values(), 0);
}

/** Shape signature of a section: its direct children's tags and roles. */
function skeleton(section: Element): string {
  return Array.from(section.children)
    .slice(0, 6)
    .map((child) => {
      const cls = (child.className || "")
        .toString()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 1)
        .join("");
      return `${child.tagName.toLowerCase()}${cls ? "." + cls : ""}`;
    })
    .join(">");
}

/** Walk every readable stylesheet rule. Cross-origin sheets throw; skip them. */
function eachRule(visit: (rule: CSSRule) => void) {
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    const walk = (list: CSSRuleList) => {
      for (const rule of Array.from(list)) {
        visit(rule);
        const nested = (rule as CSSGroupingRule).cssRules;
        if (nested) walk(nested);
      }
    };
    walk(rules);
  }
}

function hasFocusVisibleRule(): boolean {
  let found = false;
  eachRule((rule) => {
    const text = (rule as CSSStyleRule).selectorText;
    if (text && text.includes(":focus-visible")) found = true;
  });
  return found;
}

/**
 * Does the site grow its targets where pointing is coarse?
 *
 * The scan measures the window it runs in, which is a desktop one. A nav CTA
 * that is 35px with a mouse and 44px under `(pointer: coarse)` is correct, and
 * reporting it as a plain failure would teach people to ignore this check.
 */
function hasCoarsePointerSizing(): boolean {
  let found = false;
  eachRule((rule) => {
    const media = (rule as CSSMediaRule).conditionText;
    if (!media || !/pointer\s*:\s*coarse/.test(media)) return;
    const inner = (rule as CSSMediaRule).cssRules;
    if (!inner) return;
    for (const r of Array.from(inner)) {
      if (/min-height|height|padding/.test((r as CSSStyleRule).style?.cssText ?? "")) {
        found = true;
      }
    }
  });
  return found;
}

/** The stock-word gate from the 10k-websites copy review. */
const STOCK_WORDS = [
  "leverage",
  "seamless",
  "seamlessly",
  "empower",
  "unlock",
  "robust",
  "actionable",
  "data-driven",
  "solutions",
  "testament",
  "landscape",
  "delve",
  "elevate",
];

export function runSiteChecks(ctx: CheckContext = {}): SiteCheckResult[] {
  const results: SiteCheckResult[] = [];
  const push = (r: SiteCheckResult) => results.push(r);

  const ink = cssVar("--color-ink") || cssVar("--color-text") || "#171610";
  const paper = cssVar("--color-paper") || cssVar("--color-bg") || "#f3f1eb";
  const muted = cssVar("--color-muted");
  const accent = cssVar("--color-accent");

  // --- Contrast: body text -------------------------------------------------
  const ratio = contrastRatio(ink, paper);
  if (ratio === null) {
    push({
      id: "contrast",
      label: "Textkontrast",
      status: "warn",
      detail:
        "Farben fehlen.",
    });
  } else {
    push({
      id: "contrast",
      label: "Textkontrast",
      status: ratio >= 4.5 ? "pass" : ratio >= 3 ? "warn" : "fail",
      detail:
        ratio >= 4.5
          ? `${ratio.toFixed(1)}:1`
          : ratio >= 3
            ? `${ratio.toFixed(1)}:1, knapp.`
            : `${ratio.toFixed(1)}:1, zu schwach.`,
    });
  }

  // --- Contrast: muted text. The fail almost nobody checks. ----------------
  const mutedRatio = muted ? contrastRatio(muted, paper) : null;
  if (mutedRatio !== null) {
    push({
      id: "contrast-muted",
      label: "Gedämpfter Text",
      status: mutedRatio >= 4.5 ? "pass" : "fail",
      detail:
        mutedRatio >= 4.5
          ? `${mutedRatio.toFixed(1)}:1`
          : `${mutedRatio.toFixed(1)}:1, zu schwach.`,
    });
  }

  // --- Contrast: accent as link and as UI border ---------------------------
  const accentRatio = accent ? contrastRatio(accent, paper) : null;
  if (accentRatio !== null) {
    push({
      id: "contrast-accent",
      label: "Akzentkontrast",
      status:
        accentRatio >= 4.5 ? "pass" : accentRatio >= 3 ? "warn" : "fail",
      detail:
        accentRatio >= 4.5
          ? `${accentRatio.toFixed(1)}:1`
          : accentRatio >= 3
            ? `${accentRatio.toFixed(1)}:1, nur für große Schrift.`
            : `${accentRatio.toFixed(1)}:1, zu schwach.`,
    });
  }

  // --- Canvas is never pure black or white ---------------------------------
  const isPure = (c: Rgb | null) =>
    !!c &&
    ((c.r === 255 && c.g === 255 && c.b === 255) ||
      (c.r === 0 && c.g === 0 && c.b === 0));
  // Token AND what actually paints — an inline `background:#fff` on <main>
  // never touches the token and is exactly the default this check is for.
  const painted = [document.body, document.querySelector("main")]
    .filter(Boolean)
    .map((el) => getComputedStyle(el as Element).backgroundColor)
    .filter((bg) => bg && bg !== "rgba(0, 0, 0, 0)");
  const pureSources = [
    isPure(parseColor(paper)) ? `--color-paper ${paper}` : null,
    ...painted.map((bg) => (isPure(parseColor(bg)) ? bg : null)),
  ].filter(Boolean) as string[];
  push({
    id: "canvas-tint",
    label: "Grund getönt",
    status: pureSources.length ? "warn" : "pass",
    detail: pureSources.length
      ? "Reines Weiß oder Schwarz."
      : "Getönt.",
    selector: pureSources.length ? "body" : undefined,
    fix: pureSources.length ? "canvas" : undefined,
  });

  // --- Focus ---------------------------------------------------------------
  const btn = document.querySelector<HTMLElement>(".btn:not(.dl-reopen)");
  if (!btn) {
    push({
      id: "focus",
      label: "Fokus",
      status: "warn",
      detail: "Kein Button.",
    });
  } else {
    const previous = document.activeElement as HTMLElement | null;
    btn.focus();
    const style = getComputedStyle(btn);
    const outlineOk =
      style.outlineStyle !== "none" &&
      style.outlineWidth !== "0px" &&
      parseFloat(style.outlineWidth) > 0;
    const ringOk = style.boxShadow !== "none" && style.boxShadow.includes("rgb");
    btn.blur();
    previous?.focus?.();

    // Scripted .focus() does not match :focus-visible in Chrome, so a site
    // that correctly styles only :focus-visible would fail here. Fall back to
    // reading the stylesheets before calling it a miss.
    const declared = !outlineOk && !ringOk ? hasFocusVisibleRule() : false;
    push({
      id: "focus",
      label: "Fokus",
      status: outlineOk || ringOk || declared ? "pass" : "warn",
      detail:
        outlineOk || ringOk
          ? "Sichtbar."
          : declared
            ? "Mit Tab prüfen."
            : "Kein Fokus-Ring.",
    });
  }

  // --- Form labels ---------------------------------------------------------
  const forms = outsideLab(document.querySelectorAll(".site-form"));
  if (forms.length === 0) {
    push({
      id: "labels",
      label: "Labels",
      status: "warn",
      detail: "Kein Formular.",
    });
  } else {
    let missing = 0;
    forms.forEach((form) => {
      form.querySelectorAll("input, textarea, select").forEach((field) => {
        if (field.getAttribute("type") === "hidden") return;
        const id = field.getAttribute("id");
        const hasLabel =
          (id && form.querySelector(`label[for="${CSS.escape(id)}"]`)) ||
          field.closest("label") ||
          field.getAttribute("aria-label") ||
          field.getAttribute("aria-labelledby");
        if (!hasLabel) missing += 1;
      });
    });
    push({
      id: "labels",
      label: "Labels",
      status: missing === 0 ? "pass" : "fail",
      detail:
        missing === 0
          ? "Alle Felder beschriftet."
          : `${missing} Feld ohne Label.`,
    });
  }

  // --- Touch targets -------------------------------------------------------
  const buttons = outsideLab(document.querySelectorAll<HTMLElement>(".btn"));
  if (buttons.length === 0) {
    push({
      id: "hit",
      label: "Tippfläche",
      status: "warn",
      detail: "Kein Button.",
    });
  } else {
    const small = buttons.filter((b) => {
      const h = b.getBoundingClientRect().height;
      return h > 0 && h < 44;
    });
    const coarseHandled = small.length > 0 && hasCoarsePointerSizing();
    push({
      id: "hit",
      label: "Tippfläche",
      status: small.length === 0 ? "pass" : coarseHandled ? "warn" : "fail",
      detail:
        small.length === 0
          ? "Groß genug."
          : coarseHandled
            ? `${small.length} Button unter 44px. Auf dem Handy prüfen.`
            : `${small.length} Button unter 44px.`,
    });
  }

  // --- Copy ----------------------------------------------------------------
  const text = collectVisibleText();
  const slop = scanForSlop(text);
  push({
    id: "slop-copy",
    label: "KI-Sätze",
    status:
      slop.flagCount === 0 ? "pass" : slop.flagCount <= 2 ? "warn" : "fail",
    detail:
      slop.flagCount === 0
        ? "Keine Treffer."
        : `${slop.flagCount} Treffer.`,
  });

  const stockHits = STOCK_WORDS.filter((w) =>
    new RegExp(`\\b${w.replace("-", "[- ]")}\\b`, "i").test(text)
  );
  push({
    id: "stock-words",
    label: "Leere Wörter",
    status: stockHits.length === 0 ? "pass" : "fail",
    detail:
      stockHits.length === 0
        ? "Keine."
        : stockHits.join(", "),
  });

  const emDashes = (text.match(/[—–]/g) ?? []).length;
  push({
    id: "em-dash",
    label: "Gedankenstriche",
    status: emDashes === 0 ? "pass" : emDashes <= 2 ? "warn" : "fail",
    detail:
      emDashes === 0
        ? "Keine."
        : `${emDashes} Stück.`,
  });

  const fakeProof =
    /\b(10,?000\+|trusted by|world-class teams|#\s*1\b|join thousands|used by Fortune|loved by \d)/i.test(
      text
    );
  push({
    id: "fake-proof",
    label: "Erfundene Belege",
    status: fakeProof ? "fail" : "pass",
    detail: fakeProof
      ? "Verdächtige Zahl oder Logo-Zeile."
      : "Keine.",
  });

  // --- Type ----------------------------------------------------------------
  // Only the FIRST family in each stack is the brand face. Everything after
  // it is a fallback, and `Arial` sitting behind a real display face is not a
  // slop signal — flagging it made this check cry wolf on correct setups.
  const firstFamily = (stack: string) =>
    (stack.split(",")[0] ?? "")
      .trim()
      .replace(/^["']|["']$/g, "")
      .toLowerCase();
  const AI_DEFAULT_FACES = [
    "inter",
    "roboto",
    "arial",
    "helvetica",
    "helvetica neue",
    "open sans",
    "system-ui",
    "-apple-system",
    "sans-serif",
    "serif",
  ];
  const h1 = outsideLab(document.querySelectorAll("h1"))[0];
  const para = outsideLab(document.querySelectorAll("main p, p"))[0];
  const faces: Record<string, string> = {
    Body: firstFamily(
      getComputedStyle(para ?? document.body).fontFamily
    ),
    Display: firstFamily(
      h1
        ? getComputedStyle(h1).fontFamily
        : cssVar("--font-display") || getComputedStyle(document.body).fontFamily
    ),
  };
  const badFaces = Object.entries(faces).filter(([, f]) =>
    AI_DEFAULT_FACES.includes(f)
  );
  push({
    id: "ai-font",
    label: "Markenschrift",
    status: badFaces.length ? "fail" : "pass",
    detail: badFaces.length
      ? `${badFaces.map(([k, f]) => `${k}: ${f}`).join(", ")}`
      : "Gewählt.",
    selector: badFaces.length ? "h1, p" : undefined,
    fix: badFaces.length ? "font" : undefined,
  });

  // --- Purple --------------------------------------------------------------
  const purpleHits: string[] = [];
  const scanBg = (el: Element) => {
    const cs = getComputedStyle(el);
    const bg = `${cs.backgroundImage} ${cs.backgroundColor}`;
    if (isPurpleSlopBackground(bg)) purpleHits.push(el.tagName.toLowerCase());
  };
  [document.documentElement, document.body].forEach(scanBg);
  outsideLab(
    document.querySelectorAll("section, header, main, .hero, .btn")
  ).forEach(scanBg);
  push({
    id: "purple-slop",
    label: "Lila-Verlauf",
    status: purpleHits.length === 0 ? "pass" : "fail",
    detail:
      purpleHits.length === 0
        ? "Keiner."
        : `Auf ${[...new Set(purpleHits)].join(", ")}.`,
    selector: purpleHits.length ? "section, header, main, .hero, .btn" : undefined,
    fix: purpleHits.length ? "palette" : undefined,
  });

  // --- Card-O-Calypse ------------------------------------------------------
  const cardGrid = countSimilarCards();
  push({
    id: "three-cards",
    label: "Drei Karten",
    status: cardGrid >= 3 ? "warn" : "pass",
    detail:
      cardGrid >= 3
        ? `${cardGrid} gleiche Karten.`
        : "Kein Raster.",
  });

  // --- No two adjacent sections share a skeleton ---------------------------
  const sections = outsideLab(document.querySelectorAll("main section, body > section"));
  if (sections.length >= 2) {
    const repeats: string[] = [];
    for (let i = 1; i < sections.length; i += 1) {
      const a = skeleton(sections[i - 1]);
      const b = skeleton(sections[i]);
      if (a && a === b) {
        repeats.push(
          sections[i].id || sections[i].className || `Section ${i + 1}`
        );
      }
    }
    push({
      id: "adjacent-layout",
      label: "Gleiche Sections",
      status: repeats.length === 0 ? "pass" : "warn",
      detail:
        repeats.length === 0
          ? "Unterschiedlich."
          : repeats.slice(0, 3).join(", "),
    });
  }

  // --- Accent is rare ------------------------------------------------------
  const accentRgb = accent ? parseColor(accent) : null;
  if (accentRgb) {
    const key = `${accentRgb.r},${accentRgb.g},${accentRgb.b}`;
    const all = outsideLab(document.querySelectorAll<HTMLElement>("body *"));
    const painted = all.filter((el) => {
      const cs = getComputedStyle(el);
      const bg = parseColor(cs.backgroundColor);
      return bg && `${bg.r},${bg.g},${bg.b}` === key;
    });
    const share = all.length ? painted.length / all.length : 0;
    push({
      id: "accent-rare",
      label: "Akzent",
      status: painted.length <= 3 || share < 0.04 ? "pass" : "warn",
      detail:
        painted.length <= 3 || share < 0.04
          ? "Selten."
          : `${painted.length} Flächen.`,
    });
  }

  // --- Still on kit defaults? ---------------------------------------------
  const stillKit: string[] = [];
  if (ctx.isKitPalette) stillKit.push(`Theme "${ctx.paletteId}"`);
  if (ctx.isKitFont) stillKit.push(`Font-Pairing "${ctx.fontId}"`);
  if (stillKit.length) {
    // Both still on kit ids AND nothing written down is the case this check
    // exists for: that is a site that never made a decision, not a site that
    // made one and kept the default.
    const bothUnowned = stillKit.length === 2 && !ctx.hasDefaultsRationale;
    push({
      id: "kit-defaults",
      label: "Kit-Werte",
      status: bothUnowned ? "fail" : "warn",
      detail: bothUnowned
        ? "Palette und Schrift aus dem Kit."
        : "Kit-Wert, begründet.",
    });
  } else if (ctx.paletteId || ctx.fontId) {
    push({
      id: "kit-defaults",
      label: "Kit-Werte",
      status: "pass",
      detail: "Eigene Werte.",
    });
  }

  if (ctx.presetId !== undefined) {
    push({
      id: "signature",
      label: "Signature",
      status: ctx.signatureElement ? "pass" : "warn",
      detail: ctx.signatureElement
        ? "Gesetzt."
        : "Fehlt in der Config.",
    });
  }

  // --- Does the host read what the Lab writes? ----------------------------
  const take = <T extends Element>(sel: string, n: number): T[] =>
    outsideLab(document.querySelectorAll<T>(sel)).slice(0, n);

  const wired: string[] = [];
  const deaf: string[] = [];
  const record = (label: string, result: boolean | null) => {
    if (result === null) return;
    (result ? wired : deaf).push(label);
  };

  record(
    "Headline-Größe",
    probeVar(
      take("h1, h2, .display", 4),
      ["--display-size", "--type-display-size"],
      "77px",
      (cs) => `${cs.fontSize}|${cs.fontWeight}|${cs.letterSpacing}`
    )
  );
  record(
    "Fließtext-Größe",
    probeVar(
      [...take("body", 1), ...take("main p, main li, p", 6)],
      ["--body-size", "--type-body-size"],
      "23px",
      (cs) => cs.fontSize
    )
  );
  record(
    "Radius",
    probeVar(
      take(".btn, .card, input, .site-form input", 4),
      ["--radius", "--radius-base"],
      "13px",
      (cs) => cs.borderTopLeftRadius
    )
  );
  record(
    "Abstände",
    probeVar(
      take("main > section, main > article, main > section > *, .card", 8),
      ["--space", "--space-unit"],
      "37px",
      (cs) =>
        [
          cs.paddingTop,
          cs.paddingBottom,
          cs.paddingLeft,
          cs.rowGap,
          cs.columnGap,
          cs.marginBottom,
        ].join("|")
    )
  );

  if (wired.length || deaf.length) {
    push({
      id: "token-bridge",
      label: "Tokens",
      status: deaf.length === 0 ? "pass" : deaf.length >= wired.length ? "fail" : "warn",
      detail:
        deaf.length === 0
          ? "Verbunden."
          : `Ohne Wirkung: ${deaf.join(", ")}.`,
    });
  }

  push({
    id: "hero-composition",
    label: "Hero",
    status: "warn",
    detail: "Selbst ansehen.",
    manual: true,
  });

  // --- Anti-AI-Design bans from the vault ---------------------------------
  const hostNodes = outsideLab(document.querySelectorAll<HTMLElement>("body *"));

  const gradientText = hostNodes.filter((el) => {
    const cs = getComputedStyle(el);
    const clip = `${cs.backgroundClip} ${(cs as CSSStyleDeclaration & { webkitBackgroundClip?: string }).webkitBackgroundClip ?? ""}`;
    return clip.includes("text") && cs.backgroundImage.includes("gradient");
  });
  push({
    id: "gradient-text",
    label: "Verlaufsschrift",
    status: gradientText.length ? "fail" : "pass",
    detail: gradientText.length
      ? `${gradientText.length} Stelle.`
      : "Keine.",
    selector: gradientText.length ? firstSelector(gradientText[0]) : undefined,
  });

  const glass = hostNodes.filter((el) => {
    const cs = getComputedStyle(el);
    const blur = `${cs.backdropFilter} ${(cs as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter ?? ""}`;
    return /blur\(/.test(blur);
  });
  push({
    id: "glass",
    label: "Glas",
    status: glass.length ? "warn" : "pass",
    detail: glass.length
      ? `${glass.length} Stelle.`
      : "Keins.",
    selector: glass.length ? firstSelector(glass[0]) : undefined,
  });

  const glow = hostNodes.filter((el) => {
    const shadow = getComputedStyle(el).boxShadow;
    if (!shadow || shadow === "none") return false;
    return /rgba?\(\s*(1[0-9]{2}|2[0-4][0-9]|25[0-5]).*\)/.test(shadow) &&
      /(\d{2,}px)/.test(shadow);
  });
  push({
    id: "glow",
    label: "Kein Glow",
    status: glow.length ? "warn" : "pass",
    detail: glow.length
      ? `${glow.length} Stelle.`
      : "Keiner.",
    selector: glow.length ? firstSelector(glow[0]) : undefined,
  });

  const headlines = outsideLab(document.querySelectorAll<HTMLElement>("h1, h2"));
  const pillHits: HTMLElement[] = [];
  for (const h of headlines) {
    const prev = h.previousElementSibling as HTMLElement | null;
    if (!prev) continue;
    const cs = getComputedStyle(prev);
    const radius = parseFloat(cs.borderRadius) || 0;
    const text = (prev.textContent ?? "").trim();
    if (
      text.length > 0 &&
      text.length < 28 &&
      radius >= 12 &&
      prev.getBoundingClientRect().height < 40
    ) {
      pillHits.push(prev);
    }
  }
  push({
    id: "pill-kicker",
    label: "Pille",
    status: pillHits.length ? "fail" : "pass",
    detail: pillHits.length
      ? `„${(pillHits[0].textContent ?? "").trim()}“`
      : "Keine.",
    selector: pillHits.length ? firstSelector(pillHits[0]) : undefined,
  });

  const emojiHead = outsideLab(
    document.querySelectorAll<HTMLElement>("h1, h2, h3")
  ).filter((h) => /\p{Extended_Pictographic}/u.test(h.textContent ?? ""));
  push({
    id: "emoji-headline",
    label: "Emoji",
    status: emojiHead.length ? "fail" : "pass",
    detail: emojiHead.length
      ? "In der Überschrift."
      : "Keins.",
    selector: emojiHead.length ? firstSelector(emojiHead[0]) : undefined,
  });

  const displayFace = faces.Display;
  const bodyFace = faces.Body;
  const spaceInstrument =
    (displayFace.includes("space grotesk") &&
      bodyFace.includes("instrument serif")) ||
    (displayFace.includes("instrument serif") &&
      bodyFace.includes("space grotesk"));
  push({
    id: "space-instrument",
    label: "Standard-Paar",
    status: spaceInstrument ? "fail" : "pass",
    detail: spaceInstrument
      ? "Space Grotesk + Instrument Serif."
      : "Anderes Paar.",
    selector: spaceInstrument ? "h1, p" : undefined,
    fix: spaceInstrument ? "font" : undefined,
  });

  const fadeEveryScroll = hostNodes.filter((el) => {
    const cs = getComputedStyle(el);
    if (cs.animationName === "none" || !cs.animationName) return false;
    const iter = cs.animationIterationCount;
    return iter === "infinite" || Number(iter) > 1;
  });
  const motionAttr = document.documentElement.getAttribute("data-motion");
  push({
    id: "scroll-fade",
    label: "Scroll-Einblendung",
    status: fadeEveryScroll.length ? "fail" : "pass",
    detail: fadeEveryScroll.length
      ? `${fadeEveryScroll.length} Stelle.`
      : "Einmal oder gar nicht.",
    selector: fadeEveryScroll.length
      ? firstSelector(fadeEveryScroll[0])
      : undefined,
    fix: fadeEveryScroll.length ? "motion-none" : undefined,
  });

  return results;
}

function firstSelector(el: Element): string {
  if (el.id) return `#${CSS.escape(el.id)}`;
  const cls = (el.className || "")
    .toString()
    .split(/\s+/)
    .filter(Boolean)[0];
  if (cls) return `${el.tagName.toLowerCase()}.${CSS.escape(cls)}`;
  return el.tagName.toLowerCase();
}

export const MANUAL_CHECK_IDS = new Set(["hero-composition"]);
