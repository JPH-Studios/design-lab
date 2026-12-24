export type AiWritingPattern = {
  id: string;
  category: string;
  label: string;
  problem: string;
  before: string;
  after: string;
  /** Regex source (case-insensitive) or literal words */
  detectors: string[];
  sourceLabel: string;
  sourceUrl: string;
};

const WIKI =
  "https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing";
const HUMANIZER = "https://github.com/blader/humanizer";

/**
 * Curated subset of Wikipedia / Humanizer patterns for live scoring in the Copy lab.
 * Score = measured hits, not a black-box "AI detector".
 */
export const AI_WRITING_PATTERNS: AiWritingPattern[] = [
  {
    id: "ai-vocab",
    category: "Language",
    label: "AI vocabulary",
    problem:
      "LLMs overuse words like delve, landscape, tapestry, testament, pivotal, vibrant.",
    before:
      "Additionally, we delve into the evolving landscape — a testament to our vibrant vision.",
    after: "We look at how teams actually work day to day.",
    detectors: [
      "\\bdelve\\b",
      "\\blandscape\\b",
      "\\btapestry\\b",
      "\\btestament\\b",
      "\\bpivotal\\b",
      "\\bvibrant\\b",
      "\\bunderscore[sd]?\\b",
      "\\bfoster(?:ing|s)?\\b",
      "\\bgarner(?:s|ed|ing)?\\b",
      "\\bintricat(?:e|ely)\\b",
      "\\badditionally\\b",
    ],
    sourceLabel: "Wikipedia — AI vocabulary",
    sourceUrl: WIKI,
  },
  {
    id: "em-dash",
    category: "Style",
    label: "Em-dash overuse",
    problem:
      "AI text leans on em/en dashes where humans use commas, periods, or two short sentences.",
    before: "Start free — everybody uses AI — and unlock your potential.",
    after: "Start free. Keep the conversation going.",
    detectors: ["—", "–", "&mdash;", "&ndash;"],
    sourceLabel: "Wikipedia — Overuse of em dashes",
    sourceUrl: WIKI,
  },
  {
    id: "inflated",
    category: "Content",
    label: "Inflated importance",
    problem:
      "Ordinary details get framed as pivotal moments, enduring legacies, or broad trends.",
    before:
      "Our platform marks a pivotal moment, shaping the future of modern communication.",
    after: "We whisper the missing word so you can keep talking.",
    detectors: [
      "\\bpivotal moment\\b",
      "\\bstands as\\b",
      "\\bserves as\\b",
      "\\benduring\\b",
      "\\bshaping the future\\b",
      "\\brepresents a (?:shift|turning point)\\b",
    ],
    sourceLabel: "Humanizer §1 / Wikipedia significance tropes",
    sourceUrl: HUMANIZER,
  },
  {
    id: "sales",
    category: "Content",
    label: "Sales / brochure language",
    problem:
      "Nestled, breathtaking, stunning, rich heritage — ad copy dressed as information.",
    before:
      "Nestled in the heart of innovation, our stunning solution boasts a rich feature set.",
    after: "One product. Forty seats. Tickets by mail.",
    detectors: [
      "\\bnestled\\b",
      "\\bbreathtaking\\b",
      "\\bstunning\\b",
      "\\bboasts\\b",
      "\\bin the heart of\\b",
      "\\brich (?:cultural )?heritage\\b",
      "\\bgroundbreaking\\b",
      "\\bmust-visit\\b",
    ],
    sourceLabel: "Humanizer §4 Sales language",
    sourceUrl: HUMANIZER,
  },
  {
    id: "vague-sources",
    category: "Content",
    label: "Vague sources",
    problem: "Experts say / industry reports / observers — without naming anyone.",
    before: "Experts argue this is the ultimate solution for modern teams.",
    after: "In our SummerUP beta, testers asked for quieter prompts.",
    detectors: [
      "\\bexperts (?:say|argue|believe)\\b",
      "\\bindustry reports?\\b",
      "\\bobservers (?:say|have)\\b",
      "\\bsome critics argue\\b",
      "\\bstudies show\\b",
    ],
    sourceLabel: "Wikipedia — Vague attributions",
    sourceUrl: WIKI,
  },
  {
    id: "buzzwords",
    category: "Language",
    label: "Empty buzzwords",
    problem: "Unleash, supercharge, seamless, next-gen — hype without a picture.",
    before: "Unleash next-gen AI to supercharge your seamless workflow.",
    after: "Five minutes on the train. Practice the hard bits.",
    detectors: [
      "\\bunleash\\b",
      "\\bsupercharge\\b",
      "\\bseamless\\b",
      "\\bnext-gen\\b",
      "\\bleverage\\b",
      "\\bsynergy\\b",
      "\\bgame-changing\\b",
      "\\bcutting-edge\\b",
      "\\bworld-class\\b",
      "\\bAI-powered\\b",
      "\\bempower\\b",
      "\\brobust\\b",
    ],
    sourceLabel: "Design kit banned list + Humanizer",
    sourceUrl: HUMANIZER,
  },
  {
    id: "parallelism",
    category: "Grammar",
    label: "Negative parallelisms",
    problem: "Not just X, but also Y / It's not X, it's Y — formulaic AI rhythm.",
    before: "It's not just a tool, but also a partner for your journey.",
    after: "It whispers the word you forgot. You keep talking.",
    detectors: [
      "\\bnot just\\b.{0,40}\\bbut also\\b",
      "\\bit'?s not\\b.{0,40}\\bit'?s\\b",
      "\\brather than merely\\b",
    ],
    sourceLabel: "Wikipedia — Negative parallelisms",
    sourceUrl: WIKI,
  },
  {
    id: "rule-of-three",
    category: "Grammar",
    label: "Forced rule of three",
    problem: "Three stacked abstractions that could be one clear sentence.",
    before: "Faster. Smarter. Better. The ultimate solution for teams.",
    after: "You freeze mid-sentence. We give you the word.",
    detectors: [
      "\\bultimate solution\\b",
      "\\bfaster\\.\\s*smarter\\.\\s*better\\b",
      "\\breliable,\\s*scalable,\\s*and\\s*secure\\b",
    ],
    sourceLabel: "Wikipedia — Rule of three",
    sourceUrl: WIKI,
  },
  {
    id: "chatbot",
    category: "Artifacts",
    label: "Chatbot leftovers",
    problem: "As an AI, I'd be happy to, hope this helps, let me know if…",
    before: "I'd be happy to help you unlock your potential. Hope this helps!",
    after: "Mail us the date you want. We reply the same day.",
    detectors: [
      "\\bas an AI\\b",
      "\\bi'?d be happy to\\b",
      "\\bhope this helps\\b",
      "\\blet me know if\\b",
      "\\bin today'?s fast-paced\\b",
      "\\bin the ever-evolving\\b",
    ],
    sourceLabel: "Humanizer chatbot artifacts",
    sourceUrl: HUMANIZER,
  },
];
