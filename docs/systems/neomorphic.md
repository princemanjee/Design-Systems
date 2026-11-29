# Neomorphic

> Soft extrusion: everything moulded from one matte ground and modelled only by light.

**[Download Neomorphic.zip](https://github.com/princemanjee/Design-Systems/raw/main/Neomorphic.zip)** (220 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#neomorphic) · [All design systems](../README.md)

![Neomorphic cover](../previews/neomorphic.png)

Neomorphic is a brand-neutral design system of soft extrusion: every panel, card and control is moulded from one matte ground and modelled only by light. Set the hue in the Prism control panel and it becomes any project's system.

## At a glance

| | |
|---|---|
| Folder in the zip | `Neomorphic/` |
| Themes | Light, Dark, Hybrid |
| Components | 23 |
| Runtime | React 18, global `window.Neomorphic` |
| Colour tokens | 52 |
| Type families | `display`, `body`, `mono` |

## How to use it

1. Download [`Neomorphic.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Neomorphic.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.Neomorphic` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Use |
|---|---|---|---|---|
| `bg` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | The environment ground behind everything. Never set text directly on it in translucent systems; text sits on a surface. |
| `surface-1` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | Panel and card faces. Primary, secondary and muted text all meet the contrast target on it. |
| `surface-2` | `oklch(0.905 0.012 70)` | `oklch(0.275 0.012 70)` | `oklch(0.395 0.012 70)` | Second surface step: wells, selected tabs, nested faces. |
| `surface-3` | `oklch(0.88 0.014 70)` | `oklch(0.25 0.014 70)` | `oklch(0.37 0.014 70)` | Third surface step: field wells, table row hover, neutral badges. |
| `text` | `oklch(0.25 0.03 263)` | `oklch(0.97 0.01 263)` | `oklch(0.97 0.01 263)` | Primary text on surface-1, surface-2 and surface-3. 4.5:1 or better (7:1 at AAA) in every mode. |
| `text-2` | `oklch(0.365 0.027 263)` | `oklch(0.885 0.012 263)` | `oklch(0.885 0.012 263)` | Secondary text: body copy under titles, labels, table headers. Same contrast floor as text. |
| `text-muted` | `oklch(0.48 0.024 263)` | `oklch(0.8 0.015 263)` | `oklch(0.8 0.015 263)` | Muted text: hints, metadata, the Prism panel section labels. Still meets the body text floor. |
| `border-strong` | `oklch(0.575 0.04 263)` | `oklch(0.66 0.04 263)` | `oklch(0.69 0.04 263)` | Interface edges that must be seen: field outlines, checkbox and radio boxes, slider tracks, table header rule. 3:1 on every surface (4.5:1 at AAA). |
| `primary` | `oklch(0.52 0.153 263)` | `oklch(0.76 0.122 263)` | `oklch(0.8 0.1 263)` | The brand fill: primary buttons, checked boxes, switch tracks, slider fill. Carries on-primary text. |
| `on-primary` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | Text and icons on primary and primary-hover. |
| `primary-hover` | `oklch(0.47 0.153 263)` | `oklch(0.81 0.095 263)` | `oklch(0.85 0.074 263)` | Primary fill on hover. Keeps on-primary at the text target. |
| `primary-strong` | `oklch(0.44 0.153 263)` | `oklch(0.84 0.079 263)` | `oklch(0.88 0.058 263)` | Primary as text: links, ghost buttons, selected tab labels. Meets the text target on every surface. |
| `primary-soft` | `oklch(0.92 0.038 263)` | `oklch(0.3 0.054 263)` | `oklch(0.3 0.054 263)` | A quiet primary tint: selected rows, primary badges, avatar discs. Carries on-primary-soft. |
| `on-primary-soft` | `oklch(0.44 0.153 263)` | `oklch(0.84 0.079 263)` | `oklch(0.88 0.058 263)` | Text on primary-soft. |
| `accent` | `oklch(0.62 0.153 263)` | `oklch(0.84 0.079 263)` | `oklch(0.86 0.069 263)` | The second hue, set by the mixing model. Use for emphasis that is not an action: highlights, charts, the second light. |
| `on-accent` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | Text on accent. |
| `success` | `oklch(0.54 0.134 155)` | `oklch(0.68 0.14 155)` | `oklch(0.68 0.14 155)` | Success fill: toast marks, confirmed states. Pair with a word, never colour alone. |
| `on-success` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | Text on success. |
| `success-soft` | `oklch(0.93 0.05 155)` | `oklch(0.3 0.05 155)` | `oklch(0.3 0.05 155)` | Success tint behind success-ink. |
| `success-ink` | `oklch(0.45 0.112 155)` | `oklch(0.84 0.112 155)` | `oklch(0.84 0.112 155)` | Success text and badge labels, on success-soft and on surfaces. |
| `warning` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | Warning fill. |
| `on-warning` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | Text on warning. |
| `warning-soft` | `oklch(0.93 0.048 65)` | `oklch(0.3 0.05 65)` | `oklch(0.3 0.05 65)` | Warning tint behind warning-ink. |
| `warning-ink` | `oklch(0.45 0.102 65)` | `oklch(0.84 0.116 65)` | `oklch(0.84 0.116 65)` | Warning text and badge labels. |
| `danger` | `oklch(0.56 0.19 17)` | `oklch(0.68 0.19 17)` | `oklch(0.68 0.19 17)` | Danger fill: destructive buttons. |
| `on-danger` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.04 263)` | `oklch(0.22 0.04 263)` | Text on danger. |
| `danger-soft` | `oklch(0.93 0.036 17)` | `oklch(0.3 0.05 17)` | `oklch(0.3 0.05 17)` | Danger tint behind danger-ink. |
| `danger-ink` | `oklch(0.45 0.152 17)` | `oklch(0.84 0.088 17)` | `oklch(0.84 0.088 17)` | Danger text, invalid field hints and outlines. |
| `focus` | `oklch(0.5 0.153 263)` | `oklch(0.8 0.1 263)` | `oklch(0.8 0.1 263)` | The focus ring: 2px solid, offset from the control. 3:1 on every surface it can land on (4.5:1 at AAA). |
| `seg-bright` | `oklch(0.57 0.168 263)` | `oklch(0.57 0.168 263)` | `oklch(0.57 0.168 263)` | First stop of the selected segment gradient (bright). |
| `seg-mid` | `oklch(0.52 0.153 263)` | `oklch(0.52 0.153 263)` | `oklch(0.52 0.153 263)` | Middle stop of the selected segment gradient (primary). |
| `seg-deep` | `oklch(0.42 0.153 263)` | `oklch(0.42 0.153 263)` | `oklch(0.42 0.153 263)` | Last stop of the selected segment gradient (deep). |
| `on-seg` | `oklch(1 0 0)` | `oklch(1 0 0)` | `oklch(1 0 0)` | White text on the selected segment. All three stops are fitted so white meets the text target. |
| `border` | `oklch(0.25 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | The rim: the hairline that lets a corner be traced. Decorative, never the thing that models a surface. |
| `panel-fill` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | Material: the panel face. |
| `card-fill` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | Material: the card face. |
| `control-fill` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | Material: the face of buttons and the Prism trigger. |
| `titlebar-fill` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | Material: the title bar face. |
| `panel-edge` | `oklch(0.25 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | Material: the panel rim. |
| `card-edge` | `oklch(0.25 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | Material: the card rim. |
| `control-edge` | `oklch(0.25 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | Material: the control rim. |
| `titlebar-edge` | `oklch(0.25 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | `oklch(0.95 0.01 70 / 0.12)` | Material: the title bar rim or rule. |
| `panel-highlight` | `oklch(0.985 0.011 70 / 0.9)` | `oklch(0.42 0.012 70)` | `oklch(0.52 0.012 70 / 0.95)` | Material: the light side of a panel. |
| `card-highlight` | `oklch(0.985 0.011 70 / 0.9)` | `oklch(0.42 0.012 70)` | `oklch(0.52 0.012 70 / 0.95)` | Material: the light side of a card. |
| `control-highlight` | `oklch(0.985 0.011 70 / 0.9)` | `oklch(0.42 0.012 70)` | `oklch(0.52 0.012 70 / 0.95)` | Material: the light side of a control. |
| `titlebar-highlight` | `oklch(0.985 0.011 70 / 0.9)` | `oklch(0.42 0.012 70)` | `oklch(0.52 0.012 70 / 0.95)` | Material: the light on a title bar. |
| `highlight` | `oklch(0.985 0.011 70 / 0.9)` | `oklch(0.42 0.012 70)` | `oklch(0.52 0.012 70 / 0.95)` | The light side used by small parts (switch thumbs, chips). |
| `shade` | `oklch(0.73 0.016 70 / 0.55)` | `oklch(0.1 0.016 70 / 0.7)` | `oklch(0.22 0.016 70 / 0.62)` | The dark side used by small parts. |
| `env-1` | `oklch(0.93 0.01 70)` | `oklch(0.3 0.01 70)` | `oklch(0.42 0.01 70)` | The one-tone matte ground of the environment. |
| `control-shadow-hover` | `8px 8px 16px oklch(0.73 0.016 70 / 0.55), -8px -8px 16px oklch(0.985 0.011 70 / 0.9)` | `8px 8px 16px oklch(0.1 0.016 70 / 0.7), -8px -8px 16px oklch(0.42 0.012 70)` | `8px 8px 16px oklch(0.22 0.016 70 / 0.62), -8px -8px 16px oklch(0.52 0.012 70 / 0.95)` | A control under the pointer. |
| `control-shadow-pressed` | `inset 4px 4px 8px oklch(0.73 0.016 70 / 0.55), inset -4px -4px 8px oklch(0.985 0.011 70 / 0.9)` | `inset 4px 4px 8px oklch(0.1 0.016 70 / 0.7), inset -4px -4px 8px oklch(0.42 0.012 70)` | `inset 4px 4px 8px oklch(0.22 0.016 70 / 0.62), inset -4px -4px 8px oklch(0.52 0.012 70 / 0.95)` | A control being pressed. |
| `control-shadow-selected` | `inset 6px 6px 12px oklch(0.69 0.018 70 / 0.65), inset -6px -6px 12px oklch(0.985 0.011 70 / 0.9)` | `inset 6px 6px 12px oklch(0.06 0.018 70 / 0.8), inset -6px -6px 12px oklch(0.42 0.012 70)` | `inset 6px 6px 12px oklch(0.18 0.018 70 / 0.72), inset -6px -6px 12px oklch(0.52 0.012 70 / 0.95)` | A selected control. |

## Typography

| Family | Stack |
|---|---|
| `display` | "Nunito", "Segoe UI Rounded", "Trebuchet MS", system-ui, sans-serif |
| `body` | "Nunito", "Segoe UI Rounded", "Trebuchet MS", system-ui, sans-serif |
| `mono` | ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `neo-display` | 49px / 1.1 | 700 | display | Hero headlines and the system name. One per view. |
| `neo-title-1` | 31px / 1.2 | 700 | display | Page titles. |
| `neo-title-2` | 25px / 1.2 | 700 | display | Section headings inside a page. |
| `neo-title-3` | 20px / 1.3 | 700 | display | Panel title bars, card titles, dialog titles. Never smaller than body. |
| `neo-body-lg` | 20px / 1.55 | 400 | body | Lead paragraphs under a display line. |
| `neo-body` | 16px / 1.55 | 400 | body | Running text, inputs, table cells. |
| `neo-label` | 16px / 1.3 | 700 | body | Buttons, field labels, tabs, segments, navigation. Sentence case, never tracked capitals. |
| `neo-small` | 13px / 1.45 | 400 | body | Hints, metadata, badges, tooltips. Still meets the text contrast target. |
| `neo-mono` | 14px / 1.45 | 400 | mono | Numerals and readouts: the hue readout, table figures. Tabular figures. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Hairline gaps: badge dot to label, segment rail padding. |
| `space-2` | `8px` | Icon to label, tight stacks. |
| `space-3` | `12px` | Gaps between related controls. |
| `space-4` | `16px` | Default gap between fields; card inner rhythm. |
| `space-5` | `24px` | Card and section padding; gaps between cards. |
| `space-6` | `32px` | Panel padding; gaps between panels. |
| `space-7` | `48px` | Space between page sections. |
| `space-8` | `64px` | Page margins on wide screens. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-control` | `14px` | Buttons, fields, segment tracks, tabs, nav links. |
| `radius-card` | `22px` | Cards, sections, list rows, toasts, title bars inside panels. |
| `radius-panel` | `30px` | Panels, dialogs and the Prism control panel body. |
| `radius-pill` | `999px` | Badges, switch tracks, the hue track. The Prism trigger and swatch chips are always round. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Button** | Actions | A pressable action in four variants: primary, secondary, ghost and danger. |
| **TextInput** | Forms | A single-line text field with a visible label, an optional hint and an invalid state. |
| **Textarea** | Forms | A multi-line text field with the same label, hint and invalid rules as TextInput. |
| **Select** | Forms | A native select dressed in the field material. |
| **Checkbox** | Forms | An independent on/off choice with its label. |
| **Radio** | Forms | One choice from a small set; group radios with the same name. |
| **Switch** | Forms | An immediate on/off setting with role="switch". |
| **Slider** | Forms | A range input with a live readout. |
| **SegmentedControl** | Forms | A radio group drawn as segments; the selected one carries the three-stop primary gradient and white text. |
| **Tabs** | Navigation | Switches between views of the same object, with full tablist semantics. |
| **NavBar** | Navigation | The top-level navigation strip: brand name, links and actions. |
| **Card** | Containers | A self-contained object: one title, a short body, an optional footer. |
| **Panel** | Containers | The largest object: a surface with a title bar and a body. |
| **Section** | Containers | A grouped region inside a panel; nested marks a section within a section. |
| **List** |  | The container for ListRow, with list semantics. |
| **ListRow** | Containers | One row in a list: a leading disc, a title, metadata and a trailing slot. |
| **Table** | Containers | A data table with a header rule, row hover and a selected row. |
| **Badge** | Feedback | A short status label with a dot, in five tones. |
| **Tooltip** | Feedback | A short description that appears on hover and keyboard focus. |
| **Dialog** | Feedback | A modal with a title bar, a body and actions; traps focus and closes on Escape. |
| **Toast** | Feedback | A transient message in four tones, announced politely (danger is announced assertively). |
| **PrismPanel** | Theme | The live theme control every page of the family carries. |
| **Showcase** | Showcase | The system as a product: a composed screen, the live tokens, every component and the Prism control panel. |

Props for each component are in `Neomorphic/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#neomorphic).

## Design guide

The system's own guide, as shipped in its `README.md`.

### The idea

Soft extrusion. Nothing is drawn; everything is pressed into the surface or raised out of it, and light does all the modelling. Spend the boldness on that one idea; keep everything else disciplined.

### Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Neomorphic.

- The ground is a warm neutral, deliberately not white: L 0.93, chroma 0.01, held at hue 70° whatever the brand hue is (`bg`). A dual shadow needs room to push a highlight up and a shade down.
- The accent is the brand hue itself, never a second hue: under Analogous, `accent` is the primary hue at a lighter, softer step. Chroma is damped to 0.85 of standard.
- Panels are the ground's own tone (`surface-1` equals `bg`); `surface-2` and `surface-3` are 0.025 and 0.05 L deeper for wells.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

### Environment

- A flat, matte ground in exactly one tone (`env-1`). No gradient: the shadows need a uniform field.
- Nothing is ruled on the page. A moulded surface has no grid.

### Surfaces and material

- Panels are raised by a dual shadow: 12px offset, 24px blur (`panel-shadow`). The dark side (`shade`) sits 0.2 L below the surface at alpha 0.55 (0.7 in Dark); the light side (`highlight`) is the surface's own hue lifted 0.08 L at alpha 0.9, or 0.12 at alpha 1 in Dark.
- A 1px rim at alpha 0.12 (`border`) so corners can be traced. The rim never does the work the shadows should.
- Cards are inset, pressed into the panel (`card-shadow`). Fields and rails are inset wells (`field-shadow`).
- Buttons stand raised at rest (`control-shadow`), lift further on hover, and press in when pushed (`control-shadow-pressed`). A selected control presses deeper (`control-shadow-selected`).
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `neo-m-panel`, `neo-m-card`, `neo-m-section`, `neo-m-titlebar`, `neo-m-control`, `neo-m-field` and `neo-m-overlay`; put the same classes on your own elements to make them of the same stuff.

### Typography

A rounded geometric sans: Nunito, then Segoe UI Rounded and Trebuchet MS. Display weight 700. Scale ratio 1.25, body leading 1.55.

- Families: `display`: "Nunito", "Segoe UI Rounded", "Trebuchet MS", system-ui, sans-serif; `body`: "Nunito", "Segoe UI Rounded", "Trebuchet MS", system-ui, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- Hosted faces, loaded by `bundle.css` from Google Fonts: Nunito (Google Fonts, 400, 600, 700, 800).
- Set text with the type classes: `neo-display` for hero lines, `neo-title-1` to `neo-title-3` for headings and title bars, `neo-body-lg` for leads, `neo-body` for running text, `neo-label` for controls, `neo-small` for hints and metadata, `neo-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

### Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` 14px, `radius-card` 22px, `radius-panel` 30px, `radius-pill` for badges and tracks.

### Modes

- Light: the warm ground at L 0.93.
- Dark: the same warm neutral at L 0.30, the highlight lifted 0.12 at full alpha so the extrusion survives.
- Hybrid: a dusk mode, light text on a mid-tone ground at L 0.42.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

### States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover deepens the raise; pressed and selected push the control into the surface, selected deepest. Selection also carries colour (`primary-strong` text or a 2px `primary` inset ring) so it never depends on shadow alone.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

### The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous here means no second hue (accent = brand hue), because this system's own rule is "the accent is the brand hue itself". Split-comp (+150°) and Complement (+180°) move the accent as in the rest of the family.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/neomorphic`.

### Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Neomorphic.engine.restore()</script>
```

Wrap the page in `neo-env` (the environment background), then use the components from `window.Neomorphic`. Mount `Neomorphic.PrismPanel` once. To drive the theme from your own code, call `Neomorphic.engine.set({ hue: 145 })` or `Neomorphic.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

### Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

### Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

### Do not

- Borders or fills doing the job of the shadows.
- Pure white highlights, or shadows so faint the extrusion disappears.
- Low-contrast text. The surfaces are soft; the text still meets AA.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

### Decisions where the brief left room

- The brief puts the light side at the surface lifted 0.08 L; at L 0.93 that would be L 1.01, which is pure white. The lift is capped at L 0.985 so the highlight is never white.
- The brief says controls are inset. Fields, rails and tracks are inset; buttons stand raised at rest and press in on use, because a button that starts pressed has nowhere left to go. Selected controls press deepest, as the brief asks.
- Interface edges must meet 3:1, which a soft shadow cannot. Text fields, checkboxes, radios, switch and slider tracks carry a 1px `border-strong` lip for that reason only; panels and cards keep the 0.12 rim.
