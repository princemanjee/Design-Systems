# Terminal

> Phosphor and scanlines: one colour of light at three brightnesses on one black.

**[Download Terminal.zip](https://github.com/princemanjee/Design-Systems/raw/main/Terminal.zip)** (215 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#terminal) · [All design systems](../README.md)

![Terminal cover](../previews/terminal.png)

Phosphor and scanlines. One colour of light at three brightnesses on one black. Spend the boldness on that one idea and keep everything else disciplined.

## At a glance

| | |
|---|---|
| Folder in the zip | `Terminal/` |
| Themes | Dark |
| Components | 22 |
| Runtime | Vanilla JS, global `window.Terminal` |
| Colour tokens | 44 |
| Type families | `mono` |

## How to use it

1. Download [`Terminal.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Terminal.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>
```

3. The components are on `window.Terminal`. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Dark | Use |
|---|---|---|
| `background` | `oklch(0.1 0.03 263)` | The one black: L 0.10 with chroma 0.03 of the brand hue. Page ground, panel interiors and the text on every phosphor fill. |
| `surface-1` | `oklch(0.13 0.035 263)` | Hover tint for cards and table rows. Text tokens read on it. |
| `surface-2` | `oklch(0.16 0.04 263)` | Hover state of controls, list rows and segments. |
| `surface-3` | `oklch(0.2 0.045 263)` | Deepest step; reserved for large blocks (cover, empty states). |
| `border` | `oklch(0.5 0.144 263)` | Dim phosphor edge of controls and dashed cards; holds 3:1 on the ground (4.5:1 at AAA). |
| `border-strong` | `oklch(0.72 0.145 263)` | Bright phosphor edge of panels, the nav and primary buttons. |
| `text` | `oklch(0.85 0.073 263)` | Primary phosphor, about L 0.85: body copy and values on background, surface-1 and surface-2. |
| `text-secondary` | `oklch(0.66 0.18 263)` | Secondary phosphor, about L 0.66: labels, descriptions, unselected tabs. Same grounds as text. |
| `text-muted` | `oklch(0.59 0.153 263)` | Dim phosphor, about L 0.59, never grey: help text, captions, metadata. Same grounds as text. |
| `primary` | `oklch(0.85 0.073 263)` | The phosphor itself (equal to text). Inverted fills: focused and selected controls, the title bar, solid badges. |
| `primary-strong` | `oklch(0.92 0.038 263)` | Brightest phosphor: headings, titles, emphasised values. |
| `primary-soft` | `oklch(0.25 0.072 263)` | Dim phosphor wash for pressed states. |
| `accent` | `oklch(0.85 0.073 263)` | Equal to the phosphor by default. A second hue enters only when a mixing model is chosen in Prism (hue + 30, 150 or 180). |
| `success` | `oklch(0.8 0.17 157)` | Success phosphor (hue 145 leaning toward the brand); text and outline on the ground. |
| `warning` | `oklch(0.8 0.145 63)` | Warning phosphor (hue 75 leaning toward the brand). |
| `danger` | `oklch(0.8 0.115 15)` | Danger phosphor (hue 27 leaning toward the brand): destructive buttons and failed states. |
| `on-primary` | `oklch(0.1 0.03 263)` | Black text on a phosphor fill. |
| `on-primary-strong` | `oklch(0.1 0.03 263)` | Black text on primary-strong. |
| `on-primary-soft` | `oklch(0.85 0.073 263)` | Text on primary-soft. |
| `on-accent` | `oklch(0.1 0.03 263)` | Black text on an accent fill. |
| `on-success` | `oklch(0.1 0.03 263)` | Text on a success fill. |
| `on-warning` | `oklch(0.1 0.03 263)` | Text on a warning fill. |
| `on-danger` | `oklch(0.1 0.03 263)` | Text on a danger fill. |
| `focus` | `oklch(0.92 0.038 263)` | Focus outline: 2px solid, 2px offset, brightest phosphor; at least 3:1 on every ground. |
| `scrim` | `oklch(0.1 0.03 263 / 0.86)` | Overlay behind dialogs. |
| `shadow-ink` | `oklch(0.1 0.03 263)` | Kept for the family contract; Terminal casts no shadows. |
| `env-line` | `oklch(0.85 0.073 263 / 0.08)` | Scanline: the phosphor at 8% alpha, 1px every 3px across the whole page. |
| `env-dot` | `oklch(0.85 0.073 263 / 0.22)` | Phosphor dots on the 24px layout pitch. |
| `segment-bright` | `oklch(0.575 0.18 263)` | Prism only: first stop of the selected-segment gradient; white text holds 4.5:1 (7:1 at AAA). |
| `segment` | `oklch(0.505 0.18 263)` | Prism only: middle stop of the selected-segment gradient. |
| `segment-deep` | `oklch(0.435 0.18 263)` | Prism only: last stop of the selected-segment gradient. |
| `panel-fill` | `oklch(0.1 0.03 263 / 0)` | Panel material fill: transparent, so the scanlines run through. Panels are the ground itself. |
| `panel-edge` | `oklch(0.72 0.145 263)` | Panel material edge: 1px solid bright phosphor. |
| `panel-highlight` | `oklch(0.13 0.035 263)` | Panel material highlight: hover and active tint inside a panel. |
| `card-fill` | `oklch(0.1 0.03 263 / 0)` | Card material fill: none. |
| `card-edge` | `oklch(0.5 0.144 263)` | Card material edge: 1px dashed phosphor. |
| `card-highlight` | `oklch(0.13 0.035 263)` | Card hover tint. |
| `control-fill` | `oklch(0.1 0.03 263 / 0)` | Control material fill: none at rest; the phosphor when focused or selected. |
| `control-edge` | `oklch(0.5 0.144 263)` | Control material edge: 1px solid dim phosphor. |
| `control-highlight` | `oklch(0.85 0.073 263)` | Control highlight: the inverted fill. |
| `titlebar-fill` | `oklch(0.85 0.073 263)` | Title bar material fill: the phosphor, the one inverted strip of a panel. |
| `titlebar-edge` | `oklch(0.85 0.073 263)` | Title bar material edge. |
| `titlebar-text` | `oklch(0.1 0.03 263)` | Title bar text: black. |
| `titlebar-highlight` | `oklch(0.92 0.038 263)` | Title bar highlight for an active window. |

## Typography

| Family | Stack |
|---|---|
| `mono` | "Cascadia Mono", Consolas, "Courier New", monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `display` | 37.32px / 1.2 | 400 |  | Hero numbers and page titles. Weight 400; hierarchy is brightness. |
| `h1` | 31.1px / 1.2 | 400 |  | Page title. Weight 400; hierarchy is brightness. |
| `h2` | 25.92px / 1.2 | 400 |  | Section title. Weight 400; hierarchy is brightness. |
| `h3` | 21.6px / 1.2 | 400 |  | Panel and group titles. Weight 400; hierarchy is brightness. |
| `lead` | 18px / 1.2 | 400 |  | Card titles and lead lines. Weight 400; hierarchy is brightness. |
| `body` | 15px / 1.2 | 400 |  | All body copy, controls and tables. Weight 400; hierarchy is brightness. |
| `small` | 12.5px / 1.2 | 400 |  | Captions, badges, help text. Weight 400; hierarchy is brightness. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Hairline gaps, badge padding. |
| `space-2` | `8px` | Gap inside controls. |
| `space-3` | `12px` | Gap between related fields. |
| `space-4` | `16px` | Panel and card padding. |
| `space-6` | `24px` | Layout pitch: the phosphor dot grid and section gaps. |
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

Props for each component are in `Terminal/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#terminal).

## Design guide

The system's own guide, as shipped in its `README.md`.

This system is one of a family of sixteen that share a single control surface, the Prism control panel, and nothing else. Its palette logic, materials and type are its own.

### Content fundamentals

- Write like a good command-line tool: short, exact, lowercase identifiers as they are typed (`api-gateway`, `eu-west-2`), sentence case for everything else.
- Lead with the fact, then the number: "worker-queue returned 503 on 3 of 6 pods."
- Units are spaced and abbreviated: `142 ms`, `40 s`, `99.98%`.
- No exclamation marks, no emoji, no tracked all-caps labels.

### Colour

- Every colour is OKLCH and derived from one brand hue (default 263). Nothing is a hand-picked hex value. Changing the hue in Prism regenerates every role.
- Always dark. Set every page on `background` (L 0.10, chroma 0.03 of the hue).
- Text is phosphor at three brightnesses: `text` (about L 0.85) for body, `text-secondary` (about 0.66) for labels and descriptions, `text-muted` (about 0.59) for help and metadata. Never grey. All three hold 4.5:1 on `background`, `surface-1` and `surface-2` (7:1 at AAA).
- `primary-strong` is the brightest phosphor: headings and emphasised values. Hierarchy is brightness, never weight.
- `accent` equals the phosphor by default. A second hue enters only when someone picks a mixing model in Prism.
- Inverted fills (focus, selected, title bars) are `primary` with `on-primary` black text.
- Status colours sit near fixed hues (success 145, warning 75, danger 27) and lean up to 12 degrees toward the brand hue. They are text and outline colours, the same as the phosphor.
- Gamut note: for blue and violet hues the sRGB gamut cannot hold chroma 0.14 at L 0.85, so `text` and `primary-strong` carry the most chroma that fits (about 0.07 at hue 263). Green, cyan and amber hues reach the full 0.14 to 0.22.
- Contrast: body text 4.5:1, large text and interface edges 3:1 (AA). The AAA setting in Prism raises these to 7:1 and 4.5:1. At AAA the three text brightnesses compress toward each other; that is the cost of the higher ratio.

### Environment

- The page is near-black with scanlines: `env-line`, the phosphor at 8% alpha, 1px every 3px.
- Phosphor dots (`env-dot`) sit on the 24px layout pitch (`space-6`). No lines on the grid, no bloom, no glow.
- `bundle.css` paints this on `body`; panels are transparent so it runs through them.

### Surfaces and materials

- Panel: the background itself inside a 1px `panel-edge` (bright phosphor). No fill, no shadow, `radius-0`. Its title bar is the one inverted strip: `titlebar-fill` with `titlebar-text`.
- Card: a 1px dashed `card-edge`, no fill. Hover tints with `card-highlight`.
- Control: a 1px `control-edge` outline at rest. On focus and when selected it inverts: phosphor fill, black text.
- Every panel, card and control has an edge the eye can trace all the way round, corners included. Ghost buttons and unselected tabs use a dotted edge rather than none.
- Shadow tokens are all `none`.

### Type

- `--font-mono` (Cascadia Mono, Consolas, Courier New). One monospace everywhere, no exceptions. Weight 400 throughout. Leading 1.2, the height of a character cell. Scale ratio 1.2 from 15px: `small` 12.5, `body` 15, `lead` 18, `h3` 21.6, `h2` 25.92, `h1` 31.1, `display` 37.32.
- Apply a style with its class (`.h3`, `.body`, `.small`), compiled from tokens.json.
- These are system faces; no font files ship. Cascadia Mono comes with Windows Terminal and Windows 11; Consolas and Courier New cover the rest.

### States and focus

- Every control has rest, hover, pressed, focus, disabled and selected. The previews show each one by class (`is-hover`, `is-pressed`, `is-focus`, `is-disabled`, `is-selected`); in real use the pseudo-classes and ARIA attributes (`:hover`, `:active`, `:focus-visible`, `disabled`, `aria-selected`, `aria-pressed`, `aria-current`) drive the same rules.
- Focus is always visible: a 2px solid `focus` outline at 2px offset, plus the inversion.
- Motion is limited to the Prism panel opening and the switch thumb. Under `prefers-reduced-motion` every transition is off.

### Components

All components are CSS classes in `components/bundle.css`, prefixed `t-`. Load `tokens.css`, `bundle.css` and `bundle.js`, then write the markup each component's guidelines describe. `bundle.js` adds `window.Terminal` with the Prism controller and the palette engine; it needs no framework.

Button, TextInput, Textarea, Select, Checkbox, Radio, Switch, Slider, SegmentedControl, Tabs, Card, Panel, Section, NavigationBar, ListRow, Badge, Tooltip, Dialog, Toast and Table each have a card with every state. The Showcase page assembles the tokens, every component and a composed screen.

### Prism control panel

- Every page carries it. Call `window.Terminal.Prism.mount()` once after the body exists; pass `{ open: true }` to open it immediately.
- It regenerates the full palette from four axes (mode, mixing model, hue, contrast), sets the roles as custom properties on the root element and saves the state to `localStorage` under `prism:terminal`. `bundle.js` restores the saved state as it loads, before first paint.
- Defaults for Terminal: mode Dark (the only mode; the other segments are disabled), mixing model Analogous, hue 263, contrast AA. The Analogous segment shows as the default, but the accent stays the phosphor until someone picks a mixing model.
- A swatch sets the hue and chroma level within this style's own range. A palette applies its fixed brand and accent hues and dims Hue and Mixing model to 40% until a swatch or Reset brings them back.
- The panel body and segment tracks take `radius-0`. The trigger and the chips stay round in every style.
- Two parts of the family contract ask for things this style otherwise rules out: the selected segment is a three-stop gradient of the brand hue with white text, and palette chips are 135 degree gradients. Both stay inside the panel. The gradient stops (`segment-bright`, `segment`, `segment-deep`) are generated dark enough for white text to hold 4.5:1 (7:1 at AAA).

### Iconography

- No icon set. Text carries meaning: words, numbers and the native select indicator.
- The one glyph is the Prism mark: an outlined triangle with two short horizontal lines inside, the lower one fainter. It is inline SVG in `bundle.js` and takes `currentColor`.
- No emoji, no decorative arrows.

### Do not

- Grey text, bold weights, a second typeface.
- Shadows, rounded corners, gradients (the two Prism exceptions above aside).
- A light mode. A terminal on a white page is a text editor.
- Tracked all-caps labels, arrows on buttons, decorative gradients as filler.
