import type { MotionPreset } from "../types";

/**
 * Four motion directions, all of them restrained on purpose.
 *
 * The kit bans shimmer, glow pulses and floating orbs, so nothing here loops
 * forever or draws attention to itself. Each preset is one decision about how
 * the page behaves when you scroll and when you point at something.
 *
 * Every preset honours `prefers-reduced-motion`: the host CSS pins final
 * states and `applyMotionToHost` stops the observer, so a reduced-motion
 * visitor sees the finished page rather than a page waiting to animate.
 */
export const DEFAULT_MOTION_PRESETS: MotionPreset[] = [
  {
    id: "motion-none",
    label: "Keine",
    note: "Nichts bewegt sich. Alles steht sofort.",
    why: "Richtig für dichte Werkzeuge, Programme und alles, was gelesen und nicht bestaunt wird. Auch die ehrliche Wahl, wenn die Seite noch keine Bilder hat.",
  },
  {
    id: "motion-fade-up",
    label: "Fade up",
    note: "Sections blenden beim ersten Sichtbarwerden auf und steigen 12px.",
    why: "Der ruhige Standard. Einmal pro Element, nie wieder — kein Wiederholen beim Zurückscrollen, das ist der Unterschied zwischen Rhythmus und Zappeln.",
  },
  {
    id: "motion-hover-lift",
    label: "Hover lift",
    note: "Kein Scroll-Reveal. Buttons und Cards reagieren auf den Zeiger.",
    why: "Für Seiten, auf denen man klickt statt liest: Shop, Programm, Index. Die Bewegung sitzt dort, wo eine Handlung ist.",
  },
  {
    id: "motion-poster",
    label: "Plakat",
    note: "Harter, kurzer Auftritt ohne Verschiebung. Hover schaltet um statt zu gleiten.",
    why: "Gedruckt gedacht: Dinge sind da oder nicht. Passt zu Plakat-Typo und scharfen Ecken, wirkt neben weichen Schatten falsch.",
  },
  {
    id: "motion-stagger",
    label: "Staffel",
    note: "Section blendet auf, ihre Zeilen folgen einzeln — auch Tabellenzeilen.",
    why: "Für Listen, Spielpläne, Indexe: das Nacheinander sagt „das hier sind einzelne Einträge“. Bei zwei Absätzen wirkt es albern, bei zwölf Zeilen richtig.",
  },
  {
    id: "motion-clip-reveal",
    label: "Aufdecken",
    note: "Headlines werden einmal von links freigelegt, der Rest blendet auf.",
    why: "Die Bewegung sitzt auf dem einen Element, das ohnehin Aufmerksamkeit bekommt. Braucht eine große, kurze Headline — auf drei Zeilen Fließtext wird daraus Zappeln.",
  },
  {
    id: "motion-image-drift",
    label: "Bild-Drift",
    note: "Hero-Bild läuft einmal langsam von 1.06 auf 1. Kein Loop.",
    why: "Gibt einem stehenden Foto Leben, ohne Parallax. Einmalig und dann vorbei — eine endlose Ken-Burns-Schleife ist genau die Deko-Bewegung, die dieses Kit verbietet.",
  },
  {
    id: "motion-nav-shrink",
    label: "Nav schrumpft",
    note: "Sticky Header wird beim Scrollen flacher und setzt eine Kante.",
    why: "Die Bewegung erledigt eine Aufgabe: sie gibt Lesefläche zurück. Braucht eine wirklich sticky Nav, sonst passiert nichts.",
  },
];

export const KIT_MOTION_IDS: ReadonlySet<string> = new Set(
  DEFAULT_MOTION_PRESETS.map((m) => m.id)
);

export function findMotionPreset(id?: string): MotionPreset | undefined {
  return id ? DEFAULT_MOTION_PRESETS.find((m) => m.id === id) : undefined;
}
