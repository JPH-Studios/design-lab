# Design Lab Spec

Overlay unten rechts. Tabs oben: **Website | Skills | System | Graphics | Copy | Check**.

## Startpunkt-Auflösung

Das Lab öffnet **nicht** auf einem globalen Default. Reihenfolge:

```
config.selected*  →  config.recommended.*  →  industryPreset.*  →  (nichts)
```

Gesetzt in `resolveStartingPoint()` (`overlay/data/industryPresets.ts`). Das
Preset kommt aus `config.industry` oder wird per `suggestFromBrief(config.brief)`
gematcht. Ohne Treffer sagt das Lab das offen, statt still auf die
Array-Reihenfolge des Kits zurückzufallen.

## Chrome

- Knopf **Design Lab** öffnet; Schließen schließt
- **Speichern** = Clipboard: Decision-Log-Markdown (inkl. Preset,
  Brand premise, Signature, Theme, Typo-Skala, Check-Scan) **plus** ein fertiger
  `designLabConfig.ts`-Block mit allen `selected*`-Keys
- **Site-Themes:** `config.palettes` (Gruppe „Für diese Site") vor den 12
  Kit-Defaults aus `palettePresets.ts`. Wechselt die **ganze Website**

## Token-Contract — welche Variablen der Host lesen muss

Das Lab schreibt CSS-Variablen **inline auf `<html>`**. Inline schlägt jedes
Stylesheet, also gewinnt der Lab-Wert immer — solange der Host ihn überhaupt
liest.

| Lab-Regler | Schreibt (beide Namensräume) |
|------------|------------------------------|
| Typo-Skala | `--display-size` + `--type-display-size`, `-weight`, `-tracking`, `-leading`, `--body-size` + `--type-body-size`, `-leading`, `--measure` + `--type-measure` |
| Abstände | `--space`, `--space-unit`, `--dl-space` |
| Radius | `--radius`, `--radius-base`, `--dl-radius` |
| Schatten | `--elevation`, `--shadow-base`, `--dl-elevation` |
| Farben | `--color-paper/-surface/-ink/-muted/-line/-accent` (+ `-bg`, `-text`, `-border`) |
| Schrift | `--font-display`, `--font-body` |

**Die Falle, die ein echtes Projekt seine Typo-Skala gekostet hat:** das Kit
schrieb nur `--display-size`, das Projekt las `--type-display-size` und
deklarierte es mit einem harten Wert in seinem eigenen `:root`. Ein Alias im
importierten `host-tokens.css` hilft dagegen nicht — die spätere Deklaration
des Projekts gewinnt die Kaskade. Deshalb schreibt das Lab jetzt **beide**
Namen inline.

Richtige Form im Projekt: eigener Wert unter dem Namen, den das Lab schreibt,
und der präfixierte Name als Alias.

```css
--display-size: clamp(3.2rem, 11vw, 8rem);   /* unser Wert */
--type-display-size: var(--display-size);     /* Alias fürs Stylesheet */
```

**Nicht** `--display-size: var(--type-display-size, …)` oder umgekehrt mit
hartem Fallback: im Produktions-Build ohne Lab löst das auf den *Kit*-Default
auf statt auf den eigenen.

Der Check **Host liest Lab-Tokens** prüft das aktiv: er schreibt einen
Sentinel-Wert auf `<html>`, misst ob sich am Element etwas bewegt, und stellt
den alten Wert wieder her. Er testet mehrere Kandidaten pro Gruppe — ein
bewusst hart gesetzter Hero-Lede verurteilt nicht die ganze Seite.

## Host-Bindings — was das Lab überhaupt anfassen kann

Das Lab schaltet Varianten über Attribute auf `<html>`, und das CSS dahinter
greift nur an vier Haken:

| Attribut | Haken im Host | Ohne den Haken |
|----------|---------------|----------------|
| `data-button` | `.btn` | Button-Varianten tun nichts |
| `data-card` | `.card` | Card-Varianten tun nichts |
| `data-nav` | `.site-nav`, `.site-nav-links` | Nav-Varianten tun nichts |
| `data-login` | `.site-form` | Login-Varianten tun nichts |

`scanHostBindings()` zählt sie und System → Komponenten zeigt das Ergebnis
oben an. Gruppen mit 0 Treffern werden als **wirkungslos** markiert, statt
still nichts zu tun — genau dieser stille No-op las sich vorher wie ein
kaputtes Lab.

Eine 0 ist nicht automatisch ein Fehler. Eine Tabelle als Signature ist besser
als ein Card-Raster, das nur existiert, damit das Lab etwas zu tun hat. Für
diesen Fall gibt es die **Vorschau-Leiste**: echte `.btn` / `.card` /
`.site-nav` / `.site-form` unten im Fenster, mit den Tokens der Site gestylt,
sodass Varianten beurteilbar bleiben. Sie trägt `.dl-preview-strip` und ist
aus `scanHostBindings` **und** aus dem Check-Scan ausgeschlossen.

Nav-Varianten müssen auch ohne Button in der Nav wirken. `nav-centered`,
`nav-stacked`, `nav-underline` und `nav-blur` arbeiten nur auf `.site-nav` und
`.site-nav-links`.

## System

Untertabs: **Themes | Farben | Typo-Skala | Skalierung | Komponenten**

Komponenten öffnet mit dem **Bindings-Panel** und dem Block **Seite /
Sections**: jeder in `config.sections` deklarierte Abschnitt wird im DOM
gesucht und mit seinen Haken gelistet (`data-copy-id`, `data-asset-id`,
`.btn`- und `.card`-Zahl). Ein Abschnitt, dessen Anker im Markup fehlt, wird
markiert — das fängt Config und Seite ab, die auseinandergelaufen sind.

Skalierung und Komponenten sind Akkordeons (`<details>`, also Tastatur und
Suchen-im-Browser inklusive). Der Kopf jeder Gruppe zeigt den aktiven Wert
bzw. die Bindings-Zahl.

Oben ein **Preset-Banner**: `why`, `avoid`, Signature-Idee, Gegenvorschlag
(alternatives Theme + Pairing).

- **Themes:** Theme-Karten mit sechs Swatches (Paper, Surface, Line, Muted, Ink,
  Accent) → live `--color-*` auf der Host-Site. Themes nahe an einem bekannten
  AI-Klischee tragen eine Warnung
- **Farben:** Hex + Color-Picker pro Token
- **Typo-Skala:** setzt `--display-size`, `--display-weight`,
  `--display-tracking`, `--display-leading`, `--body-size`, `--body-leading`,
  `--measure`
- **Skalierung:** Spacing / Radius / Shadow = Rhythmus dieser Site

## Graphics

- **Fonts:** zwei Gruppen — „Für diese Site" (`config.fontPairings`) über
  „Kit-Katalog". Compare-Slot. `selfHost`-Pairings zeigen einen Hinweis plus
  Foundry-Link, weil ihre Vorschau bis zum Self-Hosting der Fallback ist
- **Bilder:** Datei nach `public/` → Pfad im Lab (z.B. `/hero.jpg`) →
  **Auf Seite setzen** → `img[data-asset-id]` oder `[data-asset-id]` Background
- **Motion:** vier Presets, live auf dem Host über `html[data-motion]`

## Motion

Acht Presets, jedes eine vollständige Richtung — keine kombinierbaren
Schalter. Wer zwei Verhalten will, wählt das Preset, das beide enthält.

| Preset | Was passiert | Braucht |
|--------|--------------|---------|
| `motion-none` | Nichts bewegt sich | — |
| `motion-fade-up` | Sections blenden beim ersten Sichtbarwerden auf, +12px | — |
| `motion-hover-lift` | Kein Scroll-Reveal, Buttons und Cards heben bei Hover | `.btn` / `.card` |
| `motion-poster` | Harter kurzer Auftritt ohne Verschiebung, Hover schaltet um | — |
| `motion-stagger` | Section blendet auf, Kinder und `tbody tr` folgen gestaffelt (5 Stufen à 55ms, danach gleiche Verzögerung) | Liste oder Tabelle |
| `motion-clip-reveal` | `h1`/`h2`/`.display` werden einmal von links freigelegt | kurze Headline |
| `motion-image-drift` | `[data-asset-id]` läuft einmal 18s von `scale(1.06)` auf `1`. Kein Loop | Hero-Bild |
| `motion-nav-shrink` | `html[data-dl-scrolled]` ab 40px Scroll, sticky Nav wird flacher | sticky `.site-nav` |

Scroll-Reveal läuft über einen IntersectionObserver in `applyMotionToHost`,
nicht über `animation-timeline` — der Observer funktioniert überall. Er
markiert `data-dl-inview="true"` und hört danach auf zu beobachten: einmal
enthüllt bleibt enthüllt, sonst animiert die Seite bei jedem Zurückscrollen neu.
Was beim Laden schon im Bild ist, wird sofort gesetzt statt eingeblendet.

`prefers-reduced-motion: reduce` gewinnt immer, und zwar live: wird die
Systemeinstellung bei offener Seite umgelegt, pinnt das Lab jedes Element auf
seinen Endzustand. Zusätzlich steht dieselbe Regel als `!important`-Block im
CSS. Der Motion-Tab sagt es außerdem an, damit „ich habe Fade-up gewählt und
nichts bewegt sich" eine sichtbare Antwort hat.

## Check

**Jetzt prüfen** scannt die live Site — 19 Prüfungen:

| Gruppe | Prüfungen |
|--------|-----------|
| Kontrast | Body vs. Paper, Muted vs. Paper, Akzent vs. Paper (3:1-Schwelle für Rahmen/Fokus) |
| Grund | Canvas nicht reines `#fff`/`#000` — Token **und** was tatsächlich malt |
| A11y | Fokus-Ring (mit `:focus-visible`-Fallback über die Stylesheets), Formular-Labels, Touch-Targets ≥ 44px |
| Copy | AI-Schreibmuster, Stock-Wörter-Grep-Gate, Gedankenstriche, Fake Proof |
| Look | Inter/Roboto als Brand-Face (nur erste Familie im Stack), Purple-Gradient (Hue 255–305°), 3er-Card-Grid, benachbarte Sections mit gleichem Gerüst, Akzent-Dosierung |
| Entscheidung | Site sitzt noch auf Kit-Defaults, Signature-Element benannt |

Ergebnisse sind gruppiert und einklappbar: **Kontrast & Grund | Bedienbarkeit
| Copy | Layout & Look | Entscheidungen**. Gruppen mit warn oder fail öffnen
sich von selbst, damit nichts Wichtiges hinter einem zugeklappten Kopf sitzt.

Kontext, den das DOM nicht hergibt, kommt über `CheckContext` aus dem Lab
(gewähltes Theme/Pairing, ob es Kit-Werte sind, Preset-Id, Signature).

Manuelle Bestätigung nur für visuelle Brand-Checks (z.B. Hero-Komposition).

**Kein Security-Tab** (Auth/XSS/Secrets ≠ Marketing-Lab).

## Host bindings

```html
<img data-asset-id="hero" alt="" />
<h1 data-copy-id="hero">…</h1>
<button class="btn">…</button>
<form class="site-form">…</form>
```

Import `host-tokens.css`. Das Stylesheet setzt `--measure` auf `p` und `li`
direkt, nicht auf einen Container — ein `ch` löst gegen die geerbte Schrift auf,
also misst ein Container-Cap im falschen Font.
