import type {
  ColorToken,
  CopyRewrite,
  FontPairing,
  MotionPreset,
  ScaleOption,
  TypeScaleOption,
} from "../types";

export const INSPECTOR_WIDTH_PX = 420;

const TOKEN_ALIASES: Record<string, string[]> = {
  paper: ["--color-paper", "--color-bg"],
  background: ["--color-paper", "--color-bg"],
  surface: ["--color-surface"],
  card: ["--color-surface"],
  ink: ["--color-ink", "--color-text"],
  text: ["--color-ink", "--color-text"],
  muted: ["--color-muted"],
  line: ["--color-line", "--color-border"],
  border: ["--color-line"],
  accent: ["--color-accent"],
};

function root(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  return document.documentElement;
}

export function applyInspectorOpen(open: boolean) {
  const el = root();
  if (!el || typeof document === "undefined") return;
  const width = `${INSPECTOR_WIDTH_PX}px`;
  el.style.setProperty("--dl-inspector-width", open ? width : "0px");
  document.body.classList.toggle("dl-lab-open", open);
  if (window.matchMedia("(max-width: 720px)").matches) {
    document.body.style.paddingRight = "";
  } else {
    document.body.style.paddingRight = open ? width : "";
  }
}

export function applyFontToHost(pairing: FontPairing | null) {
  const el = root();
  if (!el || !pairing) return;
  el.style.setProperty("--font-display", pairing.displayStack);
  el.style.setProperty("--font-body", pairing.bodyStack);
  el.style.setProperty("--dl-font-display", pairing.displayStack);
  el.style.setProperty("--dl-font-body", pairing.bodyStack);
}

export function applyPaletteToHost(colors: ColorToken[]) {
  const el = root();
  if (!el) return;
  for (const c of colors) {
    const key = c.name.trim().toLowerCase();
    const vars = TOKEN_ALIASES[key] ?? [`--color-${key.replace(/\s+/g, "-")}`];
    for (const v of vars) el.style.setProperty(v, c.hex);
  }
}

export function applyTokenByName(name: string, hex: string) {
  applyPaletteToHost([{ name, hex }]);
}

/** Short name, project-prefixed alias, Lab-internal mirror. */
const SCALE_VARS = {
  spacing: ["--space", "--space-unit", "--dl-space"],
  radius: ["--radius", "--radius-base", "--dl-radius"],
  shadow: ["--elevation", "--shadow-base", "--dl-elevation"],
} as const;

export function applyScaleToHost(opts: {
  spacing?: ScaleOption;
  radius?: ScaleOption;
  shadow?: ScaleOption;
}) {
  const el = root();
  if (!el) return;
  for (const kind of ["spacing", "radius", "shadow"] as const) {
    const option = opts[kind];
    if (!option) continue;
    for (const name of SCALE_VARS[kind]) {
      el.style.setProperty(name, option.value);
    }
  }
}

/**
 * Type-scale variables, written under BOTH naming conventions.
 *
 * The kit ships `--display-size`; real projects kept writing
 * `--type-display-size` because it groups better next to `--type-measure`.
 * KELLER 19 did exactly that, so the Typo-Skala tab set variables nothing read
 * and every click was a silent no-op.
 *
 * A CSS alias in host-tokens.css cannot fix this on its own: a project that
 * declares `--type-display-size` in its own `:root` wins the cascade over an
 * imported alias. Inline styles on `<html>` beat both, so writing both names
 * here is the fix, and the alias is only the safety net for projects that
 * never declare the `--type-*` names at all.
 */
const TYPE_SCALE_VARS: [keyof TypeScaleOption, string, string][] = [
  ["displaySize", "--display-size", "--type-display-size"],
  ["displayWeight", "--display-weight", "--type-display-weight"],
  ["displayTracking", "--display-tracking", "--type-display-tracking"],
  ["displayLeading", "--display-leading", "--type-display-leading"],
  ["bodySize", "--body-size", "--type-body-size"],
  ["bodyLeading", "--body-leading", "--type-body-leading"],
  ["measure", "--measure", "--type-measure"],
];

export function applyTypeScaleToHost(scale?: TypeScaleOption | null) {
  const el = root();
  if (!el || !scale) return;
  for (const [key, short, prefixed] of TYPE_SCALE_VARS) {
    const value = scale[key];
    if (typeof value !== "string") continue;
    el.style.setProperty(short, value);
    el.style.setProperty(prefixed, value);
  }
}

/* ------------------------------------------------------------------ motion */

const REVEAL_SELECTOR =
  "main > section, main > article, body > section, [data-reveal]";

let revealObserver: IntersectionObserver | null = null;
let motionMedia: MediaQueryList | null = null;
let motionMediaHandler: (() => void) | null = null;
let requestedMotionId = "motion-none";

function teardownReveal() {
  revealObserver?.disconnect();
  revealObserver = null;
}

/**
 * Mark sections as seen, once.
 *
 * Once, deliberately: re-animating on every scroll back up is the difference
 * between rhythm and fidgeting. The attribute stays on the element, so a
 * revealed section never resets.
 */
function startReveal() {
  if (typeof IntersectionObserver === "undefined") return;
  teardownReveal();
  // Drop marks from a previous preset, otherwise switching from "none" (which
  // pins everything) into a reveal preset shows no entrance at all.
  document
    .querySelectorAll("[data-dl-inview]")
    .forEach((n) => n.removeAttribute("data-dl-inview"));
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
  ).filter((n) => !n.closest(".dl-root, .dl-preview-strip"));
  if (!nodes.length) return;

  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).setAttribute("data-dl-inview", "true");
        obs.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );

  for (const node of nodes) {
    // Anything already on screen counts as seen — otherwise the first
    // viewport sits at opacity 0 until the visitor scrolls, which reads as a
    // broken page rather than an entrance.
    const box = node.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) {
      node.setAttribute("data-dl-inview", "true");
      continue;
    }
    revealObserver.observe(node);
  }
}

/** Every element keeps its final state; nothing is left waiting to animate. */
function pinAllRevealed() {
  document
    .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
    .forEach((n) => n.setAttribute("data-dl-inview", "true"));
}

/** Presets whose CSS starts sections hidden and needs the observer to reveal. */
const SCROLL_REVEAL_MOTION = new Set([
  "motion-fade-up",
  "motion-poster",
  "motion-stagger",
  "motion-clip-reveal",
  "motion-image-drift",
  "motion-nav-shrink",
]);

/** Only this preset needs a scroll position, so only it pays for a listener. */
const SCROLL_STATE_MOTION = new Set(["motion-nav-shrink"]);

let scrollHandler: (() => void) | null = null;

function teardownScrollState() {
  if (scrollHandler) window.removeEventListener("scroll", scrollHandler);
  scrollHandler = null;
  root()?.removeAttribute("data-dl-scrolled");
}

function startScrollState() {
  teardownScrollState();
  const el = root();
  if (!el) return;
  scrollHandler = () => {
    el.setAttribute("data-dl-scrolled", window.scrollY > 40 ? "true" : "false");
  };
  scrollHandler();
  window.addEventListener("scroll", scrollHandler, { passive: true });
}

function writeMotion(id: string) {
  const el = root();
  if (!el) return;
  el.setAttribute("data-motion", id);
  if (SCROLL_REVEAL_MOTION.has(id)) startReveal();
  else {
    teardownReveal();
    // Leaving a reveal preset must not strand sections at opacity 0.
    pinAllRevealed();
  }
  if (SCROLL_STATE_MOTION.has(id)) startScrollState();
  else teardownScrollState();
}

/**
 * Set the site's motion direction.
 *
 * `prefers-reduced-motion: reduce` wins over the choice, and it is re-checked
 * live: flipping the OS setting while the page is open pins every element to
 * its final state instead of only taking effect on the next load.
 */
export function applyMotionToHost(preset?: MotionPreset | null) {
  const el = root();
  if (!el || typeof window === "undefined") return;
  requestedMotionId = preset?.id ?? "motion-none";

  if (!motionMedia && typeof window.matchMedia === "function") {
    motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionMediaHandler = () => {
      writeMotion(motionMedia?.matches ? "motion-none" : requestedMotionId);
    };
    motionMedia.addEventListener?.("change", motionMediaHandler);
  }

  writeMotion(motionMedia?.matches ? "motion-none" : requestedMotionId);
}

export function clearMotionHost() {
  teardownReveal();
  teardownScrollState();
  if (motionMedia && motionMediaHandler) {
    motionMedia.removeEventListener?.("change", motionMediaHandler);
  }
  motionMedia = null;
  motionMediaHandler = null;
  root()?.removeAttribute("data-motion");
}

/* -------------------------------------------------------------- components */

export function applyComponentsToHost(selected: {
  button?: string;
  card?: string;
  login?: string;
  nav?: string;
}) {
  const el = root();
  if (!el) return;
  if (selected.button) el.setAttribute("data-button", selected.button);
  if (selected.card) el.setAttribute("data-card", selected.card);
  if (selected.login) el.setAttribute("data-login", selected.login);
  if (selected.nav) el.setAttribute("data-nav", selected.nav);
}

/** Replace text in [data-copy-id="hero"] (and rewrite.id). */
export function applyCopyToHost(rewrite: CopyRewrite) {
  if (typeof document === "undefined") return;
  const ids = [rewrite.id, rewrite.section.toLowerCase().replace(/\s+/g, "-")];
  for (const id of ids) {
    const nodes = document.querySelectorAll(`[data-copy-id="${id}"]`);
    nodes.forEach((node) => {
      node.textContent = rewrite.after;
    });
  }
}

/**
 * Apply image path to host nodes:
 * - img[data-asset-id], [data-asset-id] with background-image
 */
export function applyAssetToHost(assetId: string, path: string) {
  if (typeof document === "undefined" || !path) return;
  const nodes = document.querySelectorAll(`[data-asset-id="${assetId}"]`);
  nodes.forEach((node) => {
    if (node instanceof HTMLImageElement) {
      node.src = path;
      return;
    }
    if (node instanceof HTMLElement) {
      node.style.backgroundImage = `url("${path}")`;
      node.style.backgroundSize = node.style.backgroundSize || "cover";
      node.style.backgroundPosition = node.style.backgroundPosition || "center";
    }
  });
}

export function clearInspectorHost() {
  applyInspectorOpen(false);
}
