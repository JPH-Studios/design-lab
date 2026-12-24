export type CopyPrinciple = {
  id: string;
  title: string;
  body: string;
  attribution: string;
};

export const COPY_PRINCIPLES: CopyPrinciple[] = [
  {
    id: "dont-make-me-think",
    title: "Don't make me think",
    body: "In a few seconds the visitor knows what this is and what to do next.",
    attribution: "Steve Krug — Don't Make Me Think",
  },
  {
    id: "name-the-pain",
    title: "Name the pain first",
    body: "Lead with the stuck moment, cost, or frustration. Product second.",
    attribution: "Priestley-style pitch structure",
  },
  {
    id: "specific-or-silent",
    title: "Specific or silent",
    body: "Concrete situations and numbers you can defend — or say less.",
    attribution: "Anti-slop / conversion craft",
  },
  {
    id: "never-invent-proof",
    title: "Never invent proof",
    body: "No fake stats, logos, quotes, or testimonials you do not have.",
    attribution: "Humanizer + design kit hard rule",
  },
  {
    id: "one-ask",
    title: "One ask per screen",
    body: "One primary CTA. Secondary links stay quiet.",
    attribution: "Conversion UX",
  },
];

export const COPY_SOURCES = [
  {
    id: "humanizer",
    title: "blader/humanizer",
    url: "https://github.com/blader/humanizer",
    note: "MIT agent skill. Removes AI writing tells without inventing facts. Built on Wikipedia Signs of AI writing.",
  },
  {
    id: "wikipedia",
    title: "Wikipedia: Signs of AI writing",
    url: "https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing",
    note: "WikiProject AI Cleanup field guide. Patterns below are adapted for marketing copy.",
  },
  {
    id: "krug",
    title: "Don't Make Me Think",
    url: "https://en.wikipedia.org/wiki/Don%27t_Make_Me_Think",
    note: "Clarity principle for the five copy rules.",
  },
];

export const DEFAULT_BANNED_WORDS = [
  "unleash",
  "supercharge",
  "seamless",
  "next-gen",
  "leverage",
  "synergy",
  "delve",
  "tapestry",
  "testament",
  "landscape",
  "robust",
  "cutting-edge",
  "game-changing",
  "world-class",
  "empower",
];
