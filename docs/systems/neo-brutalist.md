# Neo Brutalist

> The ink border and the hard offset shadow: flat colour, thick lines, nothing blurred.

**[Download Neo Brutalist.zip](https://github.com/princemanjee/Design-Systems/raw/main/Neo%20Brutalist.zip)** (233 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#neo-brutalist) · [All design systems](../README.md)

![Neo Brutalist cover](../previews/neo-brutalist.png)

The ink border and the hard offset shadow. Flat colour, thick lines, nothing blurred. Spend the boldness on that one idea and keep everything else disciplined.

## At a glance

| | |
|---|---|
| Folder in the zip | `Neo Brutalist/` |
| Themes | Light, Dark, Hybrid (dusk) |
| Components | 22 |
| Runtime | Vanilla JS, global `window.NeoBrutalist` |
| Colour tokens | 44 |
| Type families | `display`, `body` |

## How to use it

1. Download [`Neo Brutalist.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Neo%20Brutalist.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>
```

3. The components are on `window.NeoBrutalist`. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid (dusk) | Use |
|---|---|---|---|---|
| `background` | `oklch(0.97 0.026 95)` | `oklch(0.18 0.015 95)` | `oklch(0.4 0.04 263)` | Warm newsprint ground (light), dark newsprint (dark) or the L 0.40 dusk ground (hybrid). Carries the grid paper. |
| `surface-1` | `oklch(0.995 0.008 95)` | `oklch(0.225 0.015 95)` | `oklch(0.35 0.04 263)` | Paper: opaque fill of panels, fields, nav and tables. |
| `surface-2` | `oklch(0.935 0.03 95)` | `oklch(0.27 0.017 95)` | `oklch(0.31 0.04 263)` | Hover tint inside panels and lists. |
| `surface-3` | `oklch(0.895 0.035 95)` | `oklch(0.31 0.02 95)` | `oklch(0.27 0.04 263)` | Pressed and disabled fill. |
| `border` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | The ink. Every edge, the title bars, the selected fill. Holds 3:1 on every ground (4.5:1 at AAA). |
| `border-strong` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Same ink as border; kept as a separate role for the family contract. |
| `text` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Ink text on background, surface-1 and surface-2. |
| `text-secondary` | `oklch(0.32 0 0)` | `oklch(0.84 0.02 95)` | `oklch(0.9 0.015 95)` | Secondary text on background, surface-1 and surface-2. |
| `text-muted` | `oklch(0.44 0 0)` | `oklch(0.74 0.02 95)` | `oklch(0.84 0.015 95)` | Help text and captions on background, surface-1 and surface-2. |
| `primary` | `oklch(0.68 0.168 263)` | `oklch(0.68 0.168 263)` | `oklch(0.68 0.168 263)` | Flat brand fill of cards and badges, L about 0.80 to 0.85 where the hue allows, always with on-primary ink text. |
| `primary-strong` | `oklch(0.5 0.2 263)` | `oklch(0.82 0.089 263)` | `oklch(0.9 0.048 263)` | Brand colour dark enough to read as text and links on background, surface-1 and surface-2. |
| `primary-soft` | `oklch(0.92 0.038 263)` | `oklch(0.32 0.07 263)` | `oklch(0.5 0.08 263)` | Selected field fill and panel highlight. Never a card fill. |
| `accent` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | Flat fill of controls: buttons, checked boxes, switches, the selected segment and tab. Complement of the brand hue by default. |
| `success` | `oklch(0.85 0.202 157)` | `oklch(0.85 0.202 157)` | `oklch(0.85 0.202 157)` | Success fill (hue 145 leaning toward the brand) with on-success ink text. |
| `warning` | `oklch(0.76 0.173 63)` | `oklch(0.76 0.173 63)` | `oklch(0.76 0.173 63)` | Warning fill (hue 75 leaning toward the brand) with on-warning ink text. |
| `danger` | `oklch(0.71 0.185 15)` | `oklch(0.71 0.185 15)` | `oklch(0.71 0.185 15)` | Danger fill (hue 27 leaning toward the brand) with on-danger ink text. |
| `on-primary` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | Ink text on primary fills. |
| `on-primary-strong` | `oklch(1 0 0)` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | Text on a primary-strong fill: white or ink, whichever holds more contrast. |
| `on-primary-soft` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Text on primary-soft. |
| `on-accent` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | Ink text on accent fills. |
| `on-success` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | Text on a success fill. |
| `on-warning` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | Text on a warning fill. |
| `on-danger` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | `oklch(0.12 0 0)` | Text on a danger fill. |
| `focus` | `oklch(0.5 0.2 263)` | `oklch(0.82 0.089 263)` | `oklch(0.9 0.048 263)` | Focus outline: 3px solid, 3px offset; at least 3:1 on every ground. |
| `scrim` | `oklch(0.12 0 0 / 0.55)` | `oklch(0.05 0 0 / 0.72)` | `oklch(0.08 0.01 263 / 0.66)` | Overlay behind dialogs. |
| `shadow-ink` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.1 0.01 263)` | Colour of every hard offset shadow: ink in light and dark, near-black in hybrid. |
| `env-line` | `oklch(0.12 0 0 / 0.3)` | `oklch(0.96 0.02 95 / 0.3)` | `oklch(0.985 0.01 95 / 0.3)` | Minor grid-paper line: ink at 30%, 24px pitch. |
| `env-major` | `oklch(0.12 0 0 / 0.5)` | `oklch(0.96 0.02 95 / 0.5)` | `oklch(0.985 0.01 95 / 0.5)` | Major grid-paper line: ink at 50%, every fourth line (96px). |
| `segment-bright` | `oklch(0.575 0.2 263)` | `oklch(0.575 0.2 263)` | `oklch(0.575 0.2 263)` | Prism only: first stop of the selected-segment gradient; white text holds 4.5:1 (7:1 at AAA). |
| `segment` | `oklch(0.505 0.2 263)` | `oklch(0.505 0.2 263)` | `oklch(0.505 0.2 263)` | Prism only: middle stop of the selected-segment gradient. |
| `segment-deep` | `oklch(0.435 0.2 263)` | `oklch(0.435 0.2 263)` | `oklch(0.435 0.2 263)` | Prism only: last stop of the selected-segment gradient. |
| `panel-fill` | `oklch(0.995 0.008 95)` | `oklch(0.225 0.015 95)` | `oklch(0.35 0.04 263)` | Panel material fill: opaque paper. |
| `panel-edge` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Panel material edge: 3px solid ink. |
| `panel-highlight` | `oklch(0.92 0.038 263)` | `oklch(0.32 0.07 263)` | `oklch(0.5 0.08 263)` | Panel material highlight: hover and active tint inside a panel. |
| `card-fill` | `oklch(0.68 0.168 263)` | `oklch(0.68 0.168 263)` | `oklch(0.68 0.168 263)` | Card material fill: the flat brand colour. |
| `card-edge` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Card material edge: 2px solid ink. |
| `card-highlight` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | Selected card fill. |
| `control-fill` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | Control material fill: the flat accent colour. |
| `control-edge` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Control material edge: 2px solid ink. |
| `control-highlight` | `oklch(0.995 0.008 95)` | `oklch(0.225 0.015 95)` | `oklch(0.35 0.04 263)` | Control highlight: paper, for secondary controls. |
| `titlebar-fill` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Title bar material fill: solid ink. |
| `titlebar-edge` | `oklch(0.12 0 0)` | `oklch(0.96 0.02 95)` | `oklch(0.985 0.01 95)` | Title bar material edge. |
| `titlebar-text` | `oklch(0.97 0.026 95)` | `oklch(0.18 0.015 95)` | `oklch(0.4 0.04 263)` | Title bar text: the ground colour on ink. |
| `titlebar-highlight` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | `oklch(0.83 0.17 83)` | Title bar highlight for an active window. |

## Typography

| Family | Stack |
|---|---|
| `display` | Impact, "Arial Narrow Bold", "Franklin Gothic Demi Cond", "Arial Narrow", sans-serif |
| `body` | "Courier New", Courier, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `display` | 67.34px / 0.95 | 900 |  | Poster headline, one per view. |
| `h1` | 50.52px / 0.95 | 900 |  | Page title. |
| `h2` | 37.9px / 0.95 | 900 |  | Section title. |
| `h3` | 28.43px / 0.95 | 900 |  | Card and panel titles. |
| `lead` | 21.33px / 1.4 | 400 |  | Lead paragraph under a headline. |
| `body` | 16px / 1.4 | 400 |  | Body copy, fields, tables. |
| `small` | 12px / 1.4 | 400 |  | Captions, badges, help text. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Hairline gaps, badge padding. |
| `space-2` | `8px` | Gap inside controls. |
| `space-3` | `12px` | Gap between related fields. |
| `space-4` | `16px` | Panel and card padding. |
| `space-6` | `24px` | Layout pitch: the grid-paper cell and section gaps. |
| `space-8` | `32px` | Gap between groups. |
| `space-12` | `48px` | Gap between page sections. |
| `space-16` | `64px` | Page margins on wide screens. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-0` | `0px` | Every panel, card, control, segment track and the Prism panel body. |
| `radius-round` | `9999px` | Only the Prism trigger and swatch chips: the one constant mark of the family. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Badge** | Feedback | A short status label; the filter form is a button. |
| **Button** | Actions | Buttons start an action; four variants, each in six states. |
| **Card** | Containers | A summary of one item; the whole card can be a link. |
| **Checkbox** | Forms | An independent on or off choice with its label. |
| **Dialog** | Feedback | A modal decision drawn as a panel over a scrim. |
| **ListRow** | Data | One row in a list of items you can open or select. |
| **NavigationBar** | Navigation | The top bar: product name, primary links and one action. |
| **Panel** | Containers | The main container: an edge you can trace, with a title bar. |
| **PrismPanel** | Theme | The Prism control panel: the live theme control every page of the family carries. |
| **Radio** | Forms | One choice from a short, visible set. |
| **Section** | Containers | A titled group on the page, with an optional collapse control. |
| **SegmentedControl** | Forms | Two to five mutually exclusive options shown side by side. |
| **Select** | Forms | A native select with the system indicator drawn by its wrapper. |
| **Showcase** | Showcase |  |
| **Slider** | Forms | A native range input for an approximate value. |
| **Switch** | Forms | An instant on or off setting; no save step. |
| **Table** | Data | Tabular data with row states for selection and focus. |
| **Tabs** | Navigation | Switches between sibling views inside one panel. |
| **TextInput** | Forms | A single-line text field with its label and help text. |
| **Textarea** | Forms | A multi-line text field for notes and messages. |
| **Toast** | Feedback | A brief, non-blocking message about something that just happened. |
| **Tooltip** | Feedback | A short label shown on hover and focus of its trigger. |

Props for each component are in `Neo Brutalist/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#neo-brutalist).

## Design guide

The system's own guide, as shipped in its `README.md`.

This system is one of a family of sixteen that share a single control surface, the Prism control panel, and nothing else. Its palette logic, materials and type are its own.

### Content fundamentals

- Write like a print shop's counter sign: short, plain, a little loud. "Print run #48 opens Monday."
- Sentence case everywhere; the poster face carries the volume, so no all-caps and no tracking.
- Concrete over clever: paper weights, colour counts, deadlines, prices.
- No exclamation marks, no emoji, no arrows on buttons.

### Colour

- Every colour is OKLCH and derived from one brand hue (default 263). Nothing is a hand-picked hex value. Changing the hue in Prism regenerates every role.
- The ground is warm newsprint, `background` L 0.97, chroma 0.026 at hue 95 whatever the brand hue is. Ink is achromatic near-black (L 0.12): `text`, `border` and `shadow-ink`.
- The style is made of colour. Cards are flat `primary` fills; controls are flat `accent` fills (the complement, hue + 180, by default). Both sit at L 0.80 to 0.85 with chroma 0.18 or more where the hue allows, and always carry ink text (`on-primary`, `on-accent`) at 4.5:1 or better.
- Gamut note: blue and violet hues cannot reach chroma 0.18 at L 0.80 in sRGB, so for them the fill drops lightness (to about L 0.68 at hue 263) to keep the colour saturated rather than go pale. Ink text still holds.
- `primary-strong` is the brand colour dark enough for links and coloured text on the ground.
- Status fills sit near fixed hues (success 145, warning 75, danger 27), lean up to 12 degrees toward the brand hue, and carry ink text.
- Dark mode keeps the fills and the ink text on them; the ground goes dark and the edges and shadows turn light (`border`, `shadow-ink` at L 0.96) so every edge still traces. Hybrid is dusk: light text on a mid-tone ground at L 0.40, with near-black hard shadows.
- Contrast: body text 4.5:1, large text and interface edges 3:1 (AA). The AAA setting in Prism raises these to 7:1 and 4.5:1. At AAA the three text brightnesses compress toward each other; that is the cost of the higher ratio.

### Environment

- Grid paper: `env-line` ink at 30% on a 24px pitch with a major line (`env-major`, 50%) every 96px. It is visible at normal laptop widths on purpose.
- `bundle.css` paints it on `body`. Text that sits directly on the grid is display size or sits in a panel.

### Surfaces and materials

- Panel: opaque `panel-fill` paper, a 3px solid ink `panel-edge`, a hard `panel-shadow` (6px 6px 0, no blur), `radius-0`. The title bar is solid ink with ground-coloured text.
- Card: a flat `card-fill` (the brand colour), 2px ink edge, `card-shadow` 4px hard offset.
- Control: 2px ink edge on a flat `accent` fill. The hard `control-shadow` appears on hover; on press the control moves 4px into it and the shadow disappears.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Selected is an ink fill with ground-coloured text for buttons, list rows and cards; an `accent` fill for segments, tabs and nav links.

### Type

- `--font-display` (Impact, Arial Narrow Bold, Franklin Gothic Demi Cond) over `--font-body` (Courier New). Display at weight 900, leading 0.95; body leading 1.4. Scale ratio 1.333 from 16px: `small` 12, `body` 16, `lead` 21.33, `h3` 28.43, `h2` 37.9, `h1` 50.52, `display` 67.34.
- Never let the browser fake the weight. Impact and its fallbacks ship a single weight that is already heavy; `bundle.css` sets `font-synthesis: none` on the root so weight 900 renders the real face instead of a smeared, synthesised bold. Keep that rule on any page that uses these styles.
- Apply a style with its class (`.display`, `.body`, `.small`), compiled from tokens.json.
- These are system faces; no font files ship. Impact and Courier New are on nearly every desktop; the stack falls back to condensed sans faces.

### States and focus

- Every control has rest, hover, pressed, focus, disabled and selected. The previews show each one by class (`is-hover`, `is-pressed`, `is-focus`, `is-disabled`, `is-selected`); in real use the pseudo-classes and ARIA attributes (`:hover`, `:active`, `:focus-visible`, `disabled`, `aria-selected`, `aria-pressed`, `aria-current`) drive the same rules.
- Focus is always visible: a 3px solid `focus` outline at 3px offset, plus the hard offset on controls.
- Motion is limited to the 80ms offset and press, the switch thumb and the Prism panel opening. Under `prefers-reduced-motion` every transition is off.

### Components

All components are CSS classes in `components/bundle.css`, prefixed `nb-`. Load `tokens.css`, `bundle.css` and `bundle.js`, then write the markup each component's guidelines describe. `bundle.js` adds `window.NeoBrutalist` with the Prism controller and the palette engine; it needs no framework.

Button, TextInput, Textarea, Select, Checkbox, Radio, Switch, Slider, SegmentedControl, Tabs, Card, Panel, Section, NavigationBar, ListRow, Badge, Tooltip, Dialog, Toast and Table each have a card with every state. The Showcase page assembles the tokens, every component and a composed screen.

### Prism control panel

- Every page carries it. Call `window.NeoBrutalist.Prism.mount()` once after the body exists; pass `{ open: true }` to open it immediately.
- It regenerates the full palette from four axes (mode, mixing model, hue, contrast), sets the roles as custom properties on the root element and saves the state to `localStorage` under `prism:neo-brutalist`. `bundle.js` restores the saved state as it loads, before first paint.
- Defaults for Neo Brutalist: mode System, mixing model Complement, hue 263, contrast AA.
- A swatch sets the hue and chroma level within this style's own range. A palette applies its fixed brand and accent hues and dims Hue and Mixing model to 40% until a swatch or Reset brings them back.
- The panel body and segment tracks take `radius-0`. The trigger and the chips stay round in every style.
- Two parts of the family contract ask for things this style otherwise rules out: the selected segment is a three-stop gradient of the brand hue with white text, and palette chips are 135 degree gradients. Both stay inside the panel. The gradient stops (`segment-bright`, `segment`, `segment-deep`) are generated dark enough for white text to hold 4.5:1 (7:1 at AAA).

### Iconography

- No icon set. Words and flat shapes carry meaning: the check mark, the select indicator and the square radio are drawn in CSS.
- The one glyph is the Prism mark: an outlined triangle with two short horizontal lines inside, the lower one fainter. It is inline SVG in `bundle.js` and takes `currentColor`.
- No emoji, no decorative arrows.

### Do not

- Blur of any kind, soft shadows, gradients (the two Prism exceptions above aside).
- Rounded corners.
- Pale tints where a flat saturated fill belongs.
- Tracked all-caps labels, arrows on buttons, decorative gradients as filler.
