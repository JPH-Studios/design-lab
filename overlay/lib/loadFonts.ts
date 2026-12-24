const loaded = new Set<string>();

/** Load Google Fonts stylesheet once per family set. */
export function ensureGoogleFonts(families: string[]) {
  if (typeof document === "undefined" || !families.length) return;
  const key = families.slice().sort().join("|");
  if (loaded.has(key)) return;
  loaded.add(key);

  const params = families
    .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}:ital,wght@0,400;0,500;0,600;0,700;1,400`)
    .join("&");
  const href = `https://fonts.googleapis.com/css2?${params}&display=swap`;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}
