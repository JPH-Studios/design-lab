export type InspirationSource = {
  name: string;
  url: string;
  use: string;
};

/** From resources.md. Rhythm and hierarchy, not the other brand's logo. */
export const INSPIRATION_SOURCES: InspirationSource[] = [
  { name: "Awwwards", url: "https://www.awwwards.com/", use: "Sites, Motion, Schrift" },
  { name: "Refero", url: "https://refero.design/", use: "Echte Produkt-Screens" },
  { name: "Land-book", url: "https://land-book.com/", use: "Landingpages" },
  { name: "Siteinspire", url: "https://www.siteinspire.com/", use: "Marken-Sites" },
  { name: "Godly", url: "https://godly.design/", use: "Starke Landings" },
  { name: "Httpster", url: "https://httpster.net/", use: "Handverlesen" },
  { name: "Mobbin", url: "https://mobbin.com/", use: "App- und Web-Flows" },
  { name: "Fonts In Use", url: "https://fontsinuse.com/", use: "Schrift in echten Marken" },
  { name: "Typ.io", url: "https://typ.io/", use: "Schrift nach Branche" },
  { name: "Fontshare", url: "https://www.fontshare.com/", use: "Freie Familien, self-host" },
  { name: "Are.na", url: "https://www.are.na/", use: "Moodboards ohne SaaS-Look" },
  { name: "Minimal Gallery", url: "https://minimal.gallery/", use: "Ruhe, Abstand, Hierarchie" },
];

export const INSPIRATION_RULE =
  "Rhythmus und Hierarchie nehmen. Logo und Farben der Referenz nicht.";
