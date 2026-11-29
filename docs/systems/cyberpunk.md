# Cyberpunk

> The neon rim and its glow, on a night that makes neon possible.

**[Download Cyberpunk.zip](https://github.com/princemanjee/Design-Systems/raw/main/Cyberpunk.zip)** (203 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#cyberpunk) · [All design systems](../README.md)

![Cyberpunk cover](../previews/cyberpunk.png)

Cyberpunk is the neon rim and its glow, on a night that makes neon possible. Spend the boldness on that one idea and keep everything else disciplined. It is one of a family of 16 systems that share only the Prism control panel.

## At a glance

| | |
|---|---|
| Folder in the zip | `Cyberpunk/` |
| Themes | Dark |
| Components | 22 |
| Runtime | React 18, global `window.Cyberpunk` |
| Colour tokens | 61 |
| Type families | `display`, `sans`, `mono` |

## How to use it

1. Download [`Cyberpunk.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Cyberpunk.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.Cyberpunk` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Dark | Use |
|---|---|---|
| `bg` | `oklch(0.12 0.024 223)` | The night: L 0.12, C 0.032 (sRGB-mapped), hue 40 degrees cooler than the brand hue. Always dark. |
| `surface` | `oklch(0.16 0.031 223)` | Panels and cards: opaque, one step lighter than the ground. |
| `surface-raised` | `oklch(0.2 0.032 223)` | Title bars, hovered rows, tooltips. |
| `surface-sunken` | `oklch(0.09 0.019 223)` | Wells: inputs, tracks, the table head. |
| `border` | `oklch(0.502 0.088 263)` | Quiet line: inputs at rest, table rules, nav bar edge. Meets the edge target on every ground. |
| `border-strong` | `oklch(0.61 0.211 263)` | The neon edge (same value as primary): panels and every control. |
| `card-line` | `oklch(0.73 0.185 53)` | The plain accent line on cards and sections. No glow, ever. |
| `text` | `oklch(0.92 0.02 223)` | Primary text on every ground. |
| `text-secondary` | `oklch(0.76 0.03 223)` | Supporting copy, unselected segments and tabs. |
| `text-muted` | `oklch(0.6 0.03 223)` | Hints, placeholders, meta. Still meets body contrast. |
| `link` | `oklch(0.61 0.211 263)` | Links and readouts: the neon. |
| `focus` | `oklch(0.9 0.03 223)` | Focus ring: a 2px near-white ring offset 3px over the ground, so it never reads as neon. |
| `primary` | `oklch(0.61 0.211 263)` | The neon: brand hue at the highest chroma the lightness allows, about 1.8 of standard. Meets body contrast as text, so controls can wear it as neon text on dark. |
| `primary-strong` | `oklch(0.67 0.174 263)` | Hovered and pressed neon fill. |
| `primary-soft` | `oklch(0.24 0.088 263)` | Selected rows and the current nav item tint. |
| `on-primary` | `oklch(0.15 0.02 263)` | Ink on a neon fill (primary buttons, checked boxes). |
| `on-primary-soft` | `oklch(0.82 0.09 263)` | Text on primary-soft. |
| `accent` | `oklch(0.73 0.185 53)` | Second neon at the brand hue plus the mixing offset (+150 by default). Card and section lines; part of the panel glow. |
| `on-accent` | `oklch(0.15 0.02 53)` | Ink on an accent fill. |
| `accent-soft` | `oklch(0.24 0.062 53)` | Accent tint for badges. |
| `on-accent-soft` | `oklch(0.82 0.115 53)` | Text on accent-soft. |
| `success` | `oklch(0.76 0.174 159.2)` | Success near hue 145, leaning toward the brand hue. Text and line colour. |
| `on-success` | `oklch(0.15 0.02 159.2)` | Ink on success. |
| `success-soft` | `oklch(0.24 0.055 159.2)` | Success tint. |
| `on-success-soft` | `oklch(0.82 0.1 159.2)` | Text on success-soft. |
| `warning` | `oklch(0.76 0.164 54.4)` | Warning near hue 75, leaning toward the brand hue. |
| `on-warning` | `oklch(0.15 0.02 54.4)` | Ink on warning. |
| `warning-soft` | `oklch(0.24 0.06 54.4)` | Warning tint. |
| `on-warning-soft` | `oklch(0.82 0.1 54.4)` | Text on warning-soft. |
| `danger` | `oklch(0.76 0.146 12.1)` | Danger near hue 27, leaning toward the brand hue. |
| `danger-strong` | `oklch(0.81 0.11 12.1)` | Pressed danger. |
| `on-danger` | `oklch(0.15 0.02 12.1)` | Ink on danger. |
| `danger-soft` | `oklch(0.24 0.06 12.1)` | Danger tint. |
| `on-danger-soft` | `oklch(0.82 0.1 12.1)` | Text on danger-soft. |
| `seg-bright` | `oklch(0.57 0.236 263)` | Selected segment, top stop of the primary gradient (the lightest neon white text still meets body contrast on). |
| `seg-mid` | `oklch(0.5 0.252 263)` | Selected segment, middle stop. |
| `seg-deep` | `oklch(0.43 0.217 263)` | Selected segment, bottom stop. |
| `on-seg` | `oklch(0.985 0.006 263)` | White text on the selected segment. |
| `shade` | `oklch(0.04 0.02 223)` | Shadow tone. |
| `primary-metal-band` | `oklch(0.435 0.132 263)` | Brightest band of metal-primary (reference for contrast checks). |
| `accent-metal-band` | `oklch(0.435 0.111 53)` | Brightest band of metal-accent. |
| `success-metal-band` | `oklch(0.43 0.099 159.2)` | Brightest band of metal-success. |
| `warning-metal-band` | `oklch(0.435 0.099 54.4)` | Brightest band of metal-warning. |
| `danger-metal-band` | `oklch(0.44 0.121 12.1)` | Brightest band of metal-danger. |
| `scrim` | `oklch(0.04 0.02 223 / 0.7)` | Dialog backdrop. |
| `rule-line` | `oklch(0.61 0.211 263 / 0.1)` | The page rules: primary at 10%. |
| `scanline` | `oklch(1 0 0 / 0.05)` | The 2px scanline: white at 5%. |
| `horizon-primary` | `oklch(0.61 0.211 263 / 0.42)` | Floor of the neon horizon. |
| `horizon-accent` | `oklch(0.73 0.185 53 / 0.22)` | Top of the neon horizon, where it fades out at 25% of the height. |
| `material-panel-fill` | `oklch(0.16 0.031 223)` | Panel fill. |
| `material-panel-edge` | `oklch(0.61 0.211 263)` | Panel edge: 1px neon. |
| `material-panel-highlight` | `oklch(0.73 0.185 53)` | Panel glow, outer ring (accent at 25%). |
| `material-card-fill` | `oklch(0.16 0.031 223)` | Card fill. |
| `material-card-edge` | `oklch(0.73 0.185 53)` | Card edge: a plain 2px accent line. |
| `material-card-highlight` | `oklch(0.73 0.185 53)` | Cards carry no light; the line is the highlight. |
| `material-control-fill` | `oklch(0.12 0.024 223)` | Controls are dark. |
| `material-control-edge` | `oklch(0.61 0.211 263)` | Control edge: 2px neon. |
| `material-control-highlight` | `oklch(0.61 0.211 263)` | Control glow on hover. |
| `material-titlebar-fill` | `oklch(0.2 0.032 223)` | Title bar fill. |
| `material-titlebar-edge` | `oklch(0.61 0.211 263)` | Title bar underline. |
| `material-titlebar-highlight` | `oklch(0.61 0.211 263)` | Title bar underline glow. |

## Typography

| Family | Stack |
|---|---|
| `display` | Bahnschrift, Eurostile, "Arial Narrow", "Roboto Condensed", sans-serif-condensed, sans-serif |
| `sans` | Consolas, "Lucida Console", "DejaVu Sans Mono", monospace |
| `mono` | Consolas, "Lucida Console", "DejaVu Sans Mono", monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `type-display` | 48.83px / 1.05 | 700 |  | Hero headline. |
| `type-h1` | 39.06px / 1.1 | 700 |  | Page headings. |
| `type-h2` | 31.25px / 1.15 | 700 |  | Section titles. |
| `type-h3` | 25px / 1.2 | 700 |  | Dialog titles, the Prism title. |
| `type-h4` | 20px / 1.25 | 700 |  | Panel, card and table titles. |
| `type-body` | 16px / 1.35 | 400 |  | Body copy. Leading 1.35. |
| `type-body-strong` | 16px / 1.35 | 700 |  | Button labels, emphasis. |
| `type-small` | 12.8px / 1.35 | 400 |  | Hints, meta, labels. Sentence case, no tracking. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Hairline gaps. |
| `space-2` | `8px` | Inside controls. |
| `space-3` | `12px` | Between chips and badges. |
| `space-4` | `16px` | Control padding, field gaps. |
| `space-5` | `24px` | Card padding. |
| `space-6` | `32px` | Panel padding, the rule pitch. |
| `space-7` | `48px` | Section rhythm. |
| `space-8` | `64px` | Page margins. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-sharp` | `0px` | Everything: panels, cards, controls, segments, the Prism panel. Corners are sharp. |
| `radius-round` | `9999px` | Only the Prism trigger, the swatch chips and radios: the family mark. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Button** | Actions | A control for actions: neon text on dark inside a 2px neon edge, glowing only on hover. |
| **TextInput** | Inputs | A single-line field: a sunken well with a 2px quiet border that turns neon on hover and glows on focus. |
| **Textarea** | Inputs | A multi-line field with the same well, edge and focus as TextInput. |
| **Select** | Inputs | A native select dressed as the field well, with a small neon chevron as its only mark. |
| **Checkbox** | Inputs | A sharp 22px box with a 2px neon edge that fills with the neon and an on-primary check when checked. |
| **Radio** | Inputs | A round box (one of the few round shapes, shared with the family mark) with a neon edge; checked fills with the neon and an on-primary dot. |
| **Switch** | Inputs | An immediate on/off setting: a sharp track with a neon edge and a square knob that slides right and turns neon when on. |
| **Slider** | Inputs | A range on a sharp track: the filled part is neon, the thumb a dark bar with a neon edge that glows on hover. |
| **SegmentedControl** | Inputs | A radio group of two to four short options in one sharp track; the selected segment is the three-stop primary gradient with white text. |
| **Tabs** | Navigation | Switches between views of one subject. |
| **Card** | Containers | A sharp pane for one item, edged with a plain 2px accent line and no light at all. |
| **Panel** | Containers | The neon object: an opaque pane one step lighter than the ground, a 1px neon edge, and the glow. |
| **Section** | Containers | A titled region: a display heading, an optional lead, a plain 2px accent line, then content. |
| **NavBar** | Navigation | The app bar: the brand in the display face beside a small neon square, a row of links, and an end slot for one action. |
| **ListRow** | Containers | One selectable item: a square monogram, a title, a meta line and a trailing value. |
| **Badge** | Feedback | A short status word in a sharp tag, edged in its tone, never glowing. |
| **Tooltip** | Feedback | A short label above its trigger on hover and keyboard focus: a sharp surface-raised tag with a 1px neon edge and the float glow. |
| **Dialog** | Feedback | A modal panel for one decision: the panel material with its glow and a drop, over a dark scrim. |
| **Toast** | Feedback | A brief message about something that just happened: a square tone mark, a title, one line, an optional dismiss. |
| **Table** | Containers | Rows of comparable records in a sharp pane edged with the accent line; the header sits in a sunken band over an accent rule. |
| **Prism** | Theme | The family's live theme control, drawn in Cyberpunk's panel material. |
| **Showcase** | Showcase |  |

Props for each component are in `Cyberpunk/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#cyberpunk).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Using this system

- Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`; the components are on `window.Cyberpunk`.
- Mount `Cyberpunk.Prism` once on every page. It restores a saved theme from localStorage the moment the bundle loads, before first paint.
- Never hard-code a colour. Every value is a custom property generated from the brand hue; Prism rewrites them all on `:root`.
- There is one theme, `dark`. There is no light mode.

### Colour

Everything is derived in OKLCH from one brand hue (default 263). Changing the hue recolours the whole system and it stays unmistakably Cyberpunk.

- **Night.** `bg` is L 0.12 at a hue 40 degrees cooler than the brand hue (stepped away from the warm pole at 55, toward blue; 263 gives 223). Chroma is asked at 0.032 and mapped into sRGB, which holds less at some hues (0.024 at 223). `surface`, `surface-raised` and `surface-sunken` sit one step above, two above and one below.
- **Neon.** `primary` is the brand hue at about 1.8 times standard chroma. Because sRGB holds different chroma at different lightness, the engine picks, per hue, the lightness that carries the most chroma while still meeting body contrast as text on every ground and carrying `on-primary` ink. Blue lands near L 0.61 C 0.21; lime near L 0.91 C 0.25.
- **Accent.** `accent` is the brand hue plus the mixing offset, solved the same way. The default mixing model here is Split-comp, so the accent sits at +150 (263 gives a neon orange at 53).
- **Semantic.** `success`, `warning` and `danger` sit near hues 145, 75 and 27, leaning 12% toward the brand hue, solved as neon text and lines with `*-soft` tints for badges.
- **Contrast.** AA: body text 4.5:1, large text and interface edges 3:1; AAA raises these to 7:1 and 4.5:1. Checked across every hue in 15-degree steps, all three mixing models, every swatch and palette, at both levels: no failures.

### Environment

Painted on `html`, fixed to the viewport:

- a neon horizon (`environment-horizon`): a linear gradient from `horizon-primary` at the floor to `horizon-accent`, fading out at 25% of the height, so the page is lit from its own floor;
- rules in the primary at 10% (`rule-line`) every 32px, both directions;
- a 2px scanline at 5% (`scanline`).

### Material

- **Neon is rare.** Glow belongs to panels and to controls on hover, nothing else. If every edge glows, none of them is neon.
- **Panels** (`cm-panel`): opaque `surface`, one step lighter than the ground, a 1px `primary` edge and `shadow-panel`: `0 0 14px` primary at 55% and `0 0 32px` accent at 25%. Title bars carry a 2px neon underline.
- **Cards and sections** carry a plain 2px `card-line` (the accent) and no light. `shadow-card` is none.
- **Controls** are neon text on dark: `primary` text on `bg` inside a 2px `primary` edge, glowing (`shadow-control-hover`) only on hover. The primary button is the one neon fill.
- **Metal.** Toned tags, selected buttons, selected cards and the danger button hover wear a metallic finish (`metal-*` with `metal-sheen`) instead of a flat tint: a brushed sheen derived from each tone, so the warm tones read as copper and bronze. The engine solves the sheen's brightest band so the text on it still meets body contrast. Tables, rows and navigation stay flat.
- **Corners are sharp** (`radius-sharp`, 0) and **borders thick** (`border-thick`, 2px). The 1px panel edge is the one thin line, because its glow gives it weight. Only the Prism trigger, the swatch chips and radios are round.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.

### Type

- Display: a squared industrial face (`--font-display`: Bahnschrift, Eurostile, Arial Narrow) at weight 700 with 0.02em tracking, for headings only, in sentence case. Body: a console face (`--font-sans`: Consolas, Lucida Console).
- Scale ratio 1.25 from 16px: 12.8, 16, 20, 25, 31.25, 39.06, 48.83, 61.04. Body leading 1.35.
- `shadow-text-neon` may light the single hero headline on a panel. Nowhere else.
- No font files ship with the system: these are system faces and the stacks fall back in order.

### Content

Terse, operational, present tense, like a console. Sentence case. Verb-first buttons ("Dispatch", "Abort run"). Lowercase handles are fine ("vanta-7"). No exclamation marks, no emoji.

### States and focus

Every interactive component is designed at rest, hover, pressed, focus, disabled and selected; the component pages show all six. Focus is a 2px near-white `focus` ring offset 3px over the ground, distinct from any neon edge. Under `prefers-reduced-motion` every transition and animation is off.

### Do not

- Glow on everything.
- A light mode.
- Rounded, friendly shapes.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. The only gradients are the horizon, the rules and scanline, the metal finishes, the selected segment's three-stop primary, and the Prism hue track.

### Iconography

No icon set and no logo ship with the system: brand names are set in the display face beside a small neon square. Its only marks are the Prism glyph, that square, the square tone marks in toasts and badges, and the small neon chevron in selects.
