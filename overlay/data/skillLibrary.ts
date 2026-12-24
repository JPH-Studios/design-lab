export type SkillRecipe = {
  paletteId: string;
  fontId: string;
  typeScaleId: string;
  spacingId: string;
  radiusId: string;
  shadowId: string;
  motionId: string;
  components: {
    button?: string;
    card?: string;
    login?: string;
    nav?: string;
  };
};

export type DesignSkill = {
  id: string;
  name: string;
  source: string;
  summary: string;
  tags: string[];
  buildsVersion: boolean;
  recipe?: SkillRecipe;
  bans: string[];
};

/**
 * Recipes the Lab can apply. The skill files stay the source of truth.
 * This list is the short form the overlay can search and switch.
 *
 * design-director is retired and is not in this list.
 */
export const DESIGN_SKILLS: DesignSkill[] = [
  {
    id: "anti-ai-design",
    name: "Anti-AI Design",
    source: "Skill anti-ai-design · Obsidian Anti-AI-Design",
    summary: "Eine Komposition. Akzent selten.",
    tags: ["anti-slop", "layout", "farbe", "schrift"],
    buildsVersion: true,
    recipe: {
      paletteId: "tinte",
      fontId: "gloock-hanken",
      typeScaleId: "type-editorial",
      spacingId: "space-airy",
      radiusId: "radius-sharp",
      shadowId: "shadow-none",
      motionId: "motion-none",
      components: {
        button: "btn-solid",
        card: "card-editorial",
        login: "login-inline",
        nav: "nav-underline",
      },
    },
    bans: [
      "Lila-nach-blau-Verlauf, Glas, Glow",
      "Inter, Roboto, Arial als Markenschrift",
      "Drei gleiche Icon-Karten",
      "Pille über der Überschrift",
    ],
  },
  {
    id: "anti-slop-web-design",
    name: "Anti-Slop Web Design",
    source: "Skill anti-slop-web-design · dieses Kit",
    summary: "Marke zuerst. Getönter Grund.",
    tags: ["anti-slop", "kit", "preset"],
    buildsVersion: true,
    recipe: {
      paletteId: "beton",
      fontId: "bricolage-plex",
      typeScaleId: "type-compact",
      spacingId: "space-grid",
      radiusId: "radius-hair",
      shadowId: "shadow-none",
      motionId: "motion-hover-lift",
      components: {
        button: "btn-outline",
        card: "card-flat",
        login: "login-inline",
        nav: "nav-wordmark-cta",
      },
    },
    bans: [
      "Cream + Serif + Terrakotta als ungefragter Start",
      "Fast-schwarz + Giftgrün",
      "Erfundene Zahlen und Logos",
    ],
  },
  {
    id: "ui-ux-pro-max",
    name: "UI UX Pro Max",
    source: "Skill ui-ux-pro-max · lokale Kataloge",
    summary: "Lesen, Treffer, eine Skala.",
    tags: ["ux", "schrift", "kontrast", "touch"],
    buildsVersion: true,
    recipe: {
      paletteId: "eis",
      fontId: "search-crimson-atkinson",
      typeScaleId: "type-quiet",
      spacingId: "space-base",
      radiusId: "radius-soft",
      shadowId: "shadow-soft",
      motionId: "motion-none",
      components: {
        button: "btn-solid",
        card: "card-editorial",
        login: "login-stacked",
        nav: "nav-wordmark-cta",
      },
    },
    bans: ["Text unter 12px", "Grau auf Grau", "Hover als einziger Weg"],
  },
  {
    id: "emil-design-eng",
    name: "Emil Design Eng",
    source: "Skill emil-design-eng",
    summary: "Bewegung mit Aufgabe.",
    tags: ["motion", "politur", "hover"],
    buildsVersion: true,
    recipe: {
      paletteId: "paper",
      fontId: "instrumentsans-petrona",
      typeScaleId: "type-editorial",
      spacingId: "space-airy",
      radiusId: "radius-soft",
      shadowId: "shadow-none",
      motionId: "motion-hover-lift",
      components: {
        button: "btn-ghost",
        card: "card-editorial",
        login: "login-inline",
        nav: "nav-underline",
      },
    },
    bans: ["Einblendung bei jedem Scroll", "Buttons, die nur verblassen"],
  },
  {
    id: "web-design-guidelines",
    name: "Web Design Guidelines",
    source: "Skill web-design-guidelines",
    summary: "Fokus, Labels, Abstand.",
    tags: ["a11y", "formular", "fokus"],
    buildsVersion: true,
    recipe: {
      paletteId: "tinte",
      fontId: "schibsted-literata",
      typeScaleId: "type-quiet",
      spacingId: "space-base",
      radiusId: "radius-soft",
      shadowId: "shadow-none",
      motionId: "motion-none",
      components: {
        button: "btn-solid",
        card: "card-flat",
        login: "login-stacked",
        nav: "nav-wordmark-cta",
      },
    },
    bans: ["Fokus-Ring entfernen", "Placeholder statt Label"],
  },
  {
    id: "apple-design",
    name: "Apple Design",
    source: "Skill apple-design · nur für App-Flächen",
    summary: "Nur für App-Flächen.",
    tags: ["app", "hig", "apple"],
    buildsVersion: true,
    recipe: {
      paletteId: "slate",
      fontId: "bricolage-plex",
      typeScaleId: "type-compact",
      spacingId: "space-base",
      radiusId: "radius-round",
      shadowId: "shadow-soft",
      motionId: "motion-none",
      components: {
        button: "btn-soft",
        card: "card-flat",
        login: "login-stacked",
        nav: "nav-blur",
      },
    },
    bans: ["Glas als Default auf einer Marketing-Seite"],
  },
  {
    id: "animation-style-index",
    name: "Animation Style Index",
    source: "Skill animation-style-index",
    summary: "Plakat-Bewegung.",
    tags: ["motion", "plakat"],
    buildsVersion: true,
    recipe: {
      paletteId: "ocker",
      fontId: "bigshoulders-public",
      typeScaleId: "type-poster",
      spacingId: "space-poster",
      radiusId: "radius-sharp",
      shadowId: "shadow-print",
      motionId: "motion-poster",
      components: {
        button: "btn-solid",
        card: "card-flat",
        login: "login-inline",
        nav: "nav-stacked",
      },
    },
    bans: ["Glow-Pulse", "Cursor-Strahl"],
  },
  {
    id: "claude-motion",
    name: "Claude Motion",
    source: "Skill claude-motion",
    summary: "Einmal gestaffelt.",
    tags: ["motion", "stagger"],
    buildsVersion: true,
    recipe: {
      paletteId: "forest",
      fontId: "marcellus-alegreya",
      typeScaleId: "type-editorial",
      spacingId: "space-wide",
      radiusId: "radius-hair",
      shadowId: "shadow-none",
      motionId: "motion-stagger",
      components: {
        button: "btn-outline",
        card: "card-editorial",
        login: "login-inline",
        nav: "nav-underline",
      },
    },
    bans: ["Loop ohne Aufgabe"],
  },
  {
    id: "gsap-core",
    name: "GSAP Core",
    source: "Skill gsap-core",
    summary: "Timeline nur mit Aufgabe.",
    tags: ["motion", "gsap"],
    buildsVersion: true,
    recipe: {
      paletteId: "tann",
      fontId: "fragment-newsreader",
      typeScaleId: "type-editorial",
      spacingId: "space-airy",
      radiusId: "radius-sharp",
      shadowId: "shadow-none",
      motionId: "motion-clip-reveal",
      components: {
        button: "btn-solid",
        card: "card-flat",
        login: "login-inline",
        nav: "nav-wordmark-cta",
      },
    },
    bans: ["CSS-Animation und GSAP auf demselben Element"],
  },
  {
    id: "dark-mode-testing",
    name: "Dark Mode Testing",
    source: "Skill dark-mode-testing",
    summary: "Dunkle Prüfversion.",
    tags: ["prüfen", "dunkel", "kontrast"],
    buildsVersion: true,
    recipe: {
      paletteId: "night",
      fontId: "schibsted-literata",
      typeScaleId: "type-quiet",
      spacingId: "space-base",
      radiusId: "radius-soft",
      shadowId: "shadow-none",
      motionId: "motion-none",
      components: {
        button: "btn-outline",
        card: "card-flat",
        login: "login-stacked",
        nav: "nav-wordmark-cta",
      },
    },
    bans: ["Heller Text auf hellem Grund"],
  },
  {
    id: "responsive-testing",
    name: "Responsive Testing",
    source: "Skill responsive-testing",
    summary: "Dichte Prüfversion.",
    tags: ["prüfen", "handy", "breite"],
    buildsVersion: true,
    recipe: {
      paletteId: "paper",
      fontId: "bricolage-plex",
      typeScaleId: "type-compact",
      spacingId: "space-tight",
      radiusId: "radius-soft",
      shadowId: "shadow-none",
      motionId: "motion-none",
      components: {
        button: "btn-wide",
        card: "card-flat",
        login: "login-stacked",
        nav: "nav-stacked",
      },
    },
    bans: ["Feste Pixelbreite", "Seitliches Scrollen"],
  },
  {
    id: "accessibility-auditing",
    name: "Accessibility Auditing",
    source: "Skill accessibility-auditing",
    summary: "Lesbare Prüfversion.",
    tags: ["prüfen", "a11y", "lesen"],
    buildsVersion: true,
    recipe: {
      paletteId: "eis",
      fontId: "search-atkinson",
      typeScaleId: "type-quiet",
      spacingId: "space-base",
      radiusId: "radius-soft",
      shadowId: "shadow-none",
      motionId: "motion-none",
      components: {
        button: "btn-solid",
        card: "card-flat",
        login: "login-stacked",
        nav: "nav-wordmark-cta",
      },
    },
    bans: ["Icon ohne Namen", "Fokus unsichtbar"],
  },
  {
    id: "figma-design",
    name: "Figma Design",
    source: "Skill figma-design",
    summary: "Figma. Keine Seitenversion.",
    tags: ["figma", "ablauf"],
    buildsVersion: false,
    bans: [],
  },
  {
    id: "rebuild-from-site",
    name: "Rebuild from Site",
    source: "Skill rebuild-from-site",
    summary: "Referenz per URL.",
    tags: ["referenz", "ablauf"],
    buildsVersion: false,
    bans: ["Layout aus einem Screenshot erfinden"],
  },
  {
    id: "web-3d",
    name: "Web 3D",
    source: "Skill web-3d",
    summary: "Echte 3D-Szene.",
    tags: ["3d", "ablauf"],
    buildsVersion: false,
    bans: [],
  },
  {
    id: "anti-ai-writing",
    name: "Anti-AI Writing",
    source: "Skill anti-ai-writing · Obsidian Anti-AI-Writing",
    summary: "Sätze. Copy-Tab.",
    tags: ["copy", "text"],
    buildsVersion: false,
    bans: [
      "Gedankenstrich als normaler Rhythmus",
      "delve, leverage, seamless, unleash",
      "Emoji in Überschriften",
    ],
  },
  {
    id: "general-video",
    name: "General Video",
    source: "Skill general-video",
    summary: "Video. Nur Verweis.",
    tags: ["video", "ablauf"],
    buildsVersion: false,
    bans: [],
  },
  {
    id: "hyperframes",
    name: "Hyperframes",
    source: "Skill hyperframes",
    summary: "Video-Motion. Nur Verweis.",
    tags: ["video", "motion", "ablauf"],
    buildsVersion: false,
    bans: [],
  },
];

export function skillBuildsVersion(
  skill: DesignSkill,
  surface: "site" | "app" = "site"
): boolean {
  if (!skill.buildsVersion || !skill.recipe) return false;
  if (skill.id === "apple-design" && surface !== "app") return false;
  return true;
}

export function findSkill(id: string): DesignSkill | undefined {
  return DESIGN_SKILLS.find((s) => s.id === id);
}

export function searchSkills(query: string): DesignSkill[] {
  const q = query.trim().toLowerCase();
  if (!q) return DESIGN_SKILLS;
  return DESIGN_SKILLS.filter((s) => {
    const hay = [s.id, s.name, s.summary, s.source, ...s.tags, ...s.bans]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
