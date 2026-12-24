# Design Lab

Design Lab ist ein Overlay. Es sitzt unten rechts auf der Seite, in die du es einbaust. Schrift, Farbe, Abstand, Motion, Skills und Check laufen live auf dieser Seite.

Es ist keine eigene Website. Wer es nutzen will, kopiert `overlay/` ins Projekt.

Das Lab hat kein Modell. **Neu bauen** schreibt keine Seite mit KI. Jeder aktive Skill mit Rezept setzt Schrift, Palette, Skala, Abstand, Radius, Motion und Komponenten.

## Einbauen

1. `overlay/` ins Projekt kopieren, zum Beispiel nach `src/design-lab/`.
2. `host-tokens.css` einmal importieren.
3. Host-Klassen setzen: `.btn`, `.card`, `.site-nav` / `.site-nav-links`, `.site-form`.
4. Copy und Bilder haken: `data-copy-id`, `data-asset-id`.
5. Eigene `designLabConfig.ts` anlegen. Vorlage: `overlay/exampleConfig.ts`.
6. `<DesignLab config={config} />` in die App hängen.

```tsx
import { DesignLab } from "./design-lab/DesignLab";
import { designLabConfig } from "./designLabConfig";
import "./design-lab/host-tokens.css";

export function App() {
  return (
    <>
      {/* Seite */}
      <DesignLab config={designLabConfig} />
    </>
  );
}
```

Unten rechts erscheint der Knopf **Design Lab**.

`brief` und `industry` setzen, dann eigene `palettes` und `fontPairings`. Ein Preset ist ein Startpunkt.

`surface: "app"` setzen, wenn die Fläche eine App ist. Nur dann baut Apple Design eine Version.

Die Host-Seite muss die Tokens lesen. Ohne `--display-size`, `--space`, `--color-paper` und die anderen Variablen aus `host-tokens.css` bleibt ein Regler ohne Wirkung.

## Bereiche im Lab

### Website

Zeigt Ablauf, Sections und Markenprüfung. Die Seite selbst liegt darunter.

### Skills

Suchen, aktivieren, **Neu bauen**.

Jeder aktive Skill mit Rezept macht eine Version derselben Seite. Umschalten zeigt die Version. **Behalten** übernimmt sie.

Skills mit Rezept:

- Anti-AI Design
- Anti-Slop Web Design
- UI UX Pro Max
- Emil Design Eng
- Web Design Guidelines
- Apple Design, nur bei `surface: "app"`
- Animation Style Index
- Claude Motion
- GSAP Core
- Dark Mode Testing, Responsive Testing, Accessibility Auditing als Prüfversion

Skills ohne Rezept stehen zum Lesen: Figma, Rebuild from Site, Web 3D, Anti-AI Writing, Video.

Die Rezepte liegen in `overlay/data/skillLibrary.ts`.

### System

Themes, Farben, Typo-Skala, Abstand, Radius, Schatten, Buttons, Cards, Nav, Formulare.

Komponenten greifen nur, wenn die Seite `.btn`, `.card`, `.site-nav` und `.site-form` hat. Fehlt der Haken, bleibt die Variante ohne Wirkung.

### Graphics

**Fonts.** Kit-Katalog mit zwölf Pairings. Die Suche geht über weitere Paare. Jede Karte zeigt Lizenz und ob die Schrift sofort lädt oder selbst gehostet werden muss.

**Palette.** Die aktuellen Farben der Seite.

**Bilder.** Pfad setzen und auf `data-asset-id` legen.

**Motion.** Ein Preset, live auf der Seite. `prefers-reduced-motion` gewinnt.

**Inspiration.** Awwwards, Refero, Fonts In Use, Typ.io, Mobbin. Rhythmus und Hierarchie nehmen. Logo und Farben der Referenz bleiben draußen.

### Copy

Before und After. After geht live auf `data-copy-id`. Der Zähler findet bekannte KI-Muster.

### Check

Scannt die offene Seite: Kontrast, Grund, Fokus, Labels, Tippfläche, Copy, Schrift, Lila-Verlauf, drei Karten, gleiche Sections, Akzent, Kit-Werte, Tokens.

Dazu die Verbote aus Anti-AI-Design: Verlaufsschrift, Glas, Glow, Pille über der Überschrift, Emoji in der Überschrift, Space Grotesk plus Instrument Serif, Einblendung bei jedem Scroll.

**Zeigen** springt zur Stelle. **Richten** setzt den Wert, wenn das Lab ihn selbst schreibt. Was ein Mensch entscheiden muss, bleibt eine Warnung.

## Speichern

**Speichern** legt Markdown und den Config-Block in die Zwischenablage. Beides in `DESIGN.md` und `designLabConfig.ts` einfügen. Ohne diesen Schritt gilt nach dem Reload wieder die Config.

Vorlage für `DESIGN.md`: `DESIGN.md.template`.

## Host-Klassen

| Lab-Regler | Seite braucht |
|---|---|
| Buttons | `.btn` |
| Cards | `.card` |
| Nav | `.site-nav`, `.site-nav-links` |
| Formulare | `.site-form` |
| Copy | `data-copy-id` |
| Bilder | `data-asset-id` |
| Tokens | `host-tokens.css`, Variablen wie `--display-size`, `--space`, `--color-paper` |

Wenn ein Regler nichts tut: Check → Tokens. Oder System → Komponenten, dort steht die Zahl der Haken.

## Dateien

- `overlay/` — Lab, Tokens, Kataloge, Skill-Rezepte
- `overlay/exampleConfig.ts` — volle Beispiel-Config
- `overlay/DesignLab.tsx` — Zustand und Live-Anwendung
- `overlay/shell/LabShell.tsx` — Tabs
- `overlay/data/skillLibrary.ts` — Skill-Rezepte
- `overlay/lib/runSiteChecks.ts` — Check
- `overlay/host-tokens.css` — Token-Vertrag für die Host-Seite
- `DESIGN.md.template` — Vorlage nach dem Speichern
- `design-lab-spec.md` — Token-Vertrag und Startpunkt
