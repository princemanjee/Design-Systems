# Aurora Mesh

> A mesh of neighbouring hues glowing into each other, seen through light veils.

**[Download Aurora Mesh.zip](https://github.com/princemanjee/Design-Systems/raw/main/Aurora%20Mesh.zip)** (225 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#aurora-mesh) · [All design systems](../README.md)

![Aurora Mesh cover](../previews/aurora-mesh.png)

Aurora Mesh is a brand-neutral design system built on a mesh of neighbouring hues glowing into each other across the whole room, seen through light veils. Set the hue in the Prism control panel and the whole mesh moves with it.

## At a glance

| | |
|---|---|
| Folder in the zip | `Aurora Mesh/` |
| Themes | Light, Dark, Hybrid |
| Components | 23 |
| Runtime | React 18, global `window.AuroraMesh` |
| Colour tokens | 58 |
| Type families | `display`, `body`, `mono` |

## How to use it

1. Download [`Aurora Mesh.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Aurora%20Mesh.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.AuroraMesh` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Use |
|---|---|---|---|---|
| `bg` | `oklch(0.965 0.017 263)` | `oklch(0.16 0.03 263)` | `oklch(0.4 0.04 263)` | The environment ground behind everything. Never set text directly on it in translucent systems; text sits on a surface. |
| `surface-1` | `oklch(0.99 0.005 263)` | `oklch(0.2 0.02 263)` | `oklch(0.35 0.025 263)` | Panel and card faces. Primary, secondary and muted text all meet the contrast target on it. |
| `surface-2` | `oklch(0.975 0.008 263)` | `oklch(0.24 0.008 263)` | `oklch(0.39 0.008 263)` | Second surface step: wells, selected tabs, nested faces. |
| `surface-3` | `oklch(0.955 0.012 263)` | `oklch(0.28 0.012 263)` | `oklch(0.43 0.012 263)` | Third surface step: field wells, table row hover, neutral badges. |
| `text` | `oklch(0.25 0.05 263)` | `oklch(0.97 0.01 263)` | `oklch(0.97 0.01 263)` | Primary text on surface-1, surface-2 and surface-3. 4.5:1 or better (7:1 at AAA) in every mode. |
| `text-2` | `oklch(0.34 0.045 263)` | `oklch(0.885 0.012 263)` | `oklch(0.9 0.012 263)` | Secondary text: body copy under titles, labels, table headers. Same contrast floor as text. |
| `text-muted` | `oklch(0.43 0.04 263)` | `oklch(0.8 0.015 263)` | `oklch(0.83 0.015 263)` | Muted text: hints, metadata, the Prism panel section labels. Still meets the body text floor. |
| `border-strong` | `oklch(0.52 0.04 263)` | `oklch(0.66 0.04 263)` | `oklch(0.715 0.04 263)` | Interface edges that must be seen: field outlines, checkbox and radio boxes, slider tracks, table header rule. 3:1 on every surface (4.5:1 at AAA). |
| `primary` | `oklch(0.52 0.243 263)` | `oklch(0.74 0.134 263)` | `oklch(0.8 0.1 263)` | The brand fill: primary buttons, checked boxes, switch tracks, slider fill. Carries on-primary text. |
| `on-primary` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | Text and icons on primary and primary-hover. |
| `primary-hover` | `oklch(0.47 0.239 263)` | `oklch(0.79 0.106 263)` | `oklch(0.85 0.074 263)` | Primary fill on hover. Keeps on-primary at the text target. |
| `primary-strong` | `oklch(0.44 0.224 263)` | `oklch(0.82 0.09 263)` | `oklch(0.88 0.058 263)` | Primary as text: links, ghost buttons, selected tab labels. Meets the text target on every surface. |
| `primary-soft` | `oklch(0.92 0.038 263)` | `oklch(0.3 0.07 263)` | `oklch(0.3 0.07 263)` | A quiet primary tint: selected rows, primary badges, avatar discs. Carries on-primary-soft. |
| `on-primary-soft` | `oklch(0.44 0.224 263)` | `oklch(0.82 0.09 263)` | `oklch(0.88 0.058 263)` | Text on primary-soft. |
| `accent` | `oklch(0.6 0.108 218)` | `oklch(0.78 0.14 218)` | `oklch(0.82 0.138 218)` | The second hue, set by the mixing model. Use for emphasis that is not an action: highlights, charts, the second light. |
| `on-accent` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | Text on accent. |
| `success` | `oklch(0.54 0.134 155)` | `oklch(0.68 0.14 155)` | `oklch(0.68 0.14 155)` | Success fill: toast marks, confirmed states. Pair with a word, never colour alone. |
| `on-success` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | Text on success. |
| `success-soft` | `oklch(0.93 0.05 155)` | `oklch(0.3 0.05 155)` | `oklch(0.3 0.05 155)` | Success tint behind success-ink. |
| `success-ink` | `oklch(0.415 0.103 155)` | `oklch(0.84 0.112 155)` | `oklch(0.84 0.112 155)` | Success text and badge labels, on success-soft and on surfaces. |
| `warning` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | Warning fill. |
| `on-warning` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | Text on warning. |
| `warning-soft` | `oklch(0.93 0.048 65)` | `oklch(0.3 0.05 65)` | `oklch(0.3 0.05 65)` | Warning tint behind warning-ink. |
| `warning-ink` | `oklch(0.435 0.098 65)` | `oklch(0.84 0.116 65)` | `oklch(0.84 0.116 65)` | Warning text and badge labels. |
| `danger` | `oklch(0.56 0.19 17)` | `oklch(0.68 0.19 17)` | `oklch(0.68 0.19 17)` | Danger fill: destructive buttons. |
| `on-danger` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | Text on danger. |
| `danger-soft` | `oklch(0.93 0.036 17)` | `oklch(0.3 0.05 17)` | `oklch(0.3 0.05 17)` | Danger tint behind danger-ink. |
| `danger-ink` | `oklch(0.445 0.152 17)` | `oklch(0.84 0.088 17)` | `oklch(0.84 0.088 17)` | Danger text, invalid field hints and outlines. |
| `focus` | `oklch(0.5 0.243 263)` | `oklch(0.8 0.1 263)` | `oklch(0.8 0.1 263)` | The focus ring: 2px solid, offset from the control. 3:1 on every surface it can land on (4.5:1 at AAA). |
| `seg-bright` | `oklch(0.575 0.233 263)` | `oklch(0.575 0.233 263)` | `oklch(0.575 0.233 263)` | First stop of the selected segment gradient (bright). |
| `seg-mid` | `oklch(0.525 0.243 263)` | `oklch(0.525 0.243 263)` | `oklch(0.525 0.243 263)` | Middle stop of the selected segment gradient (primary). |
| `seg-deep` | `oklch(0.425 0.217 263)` | `oklch(0.425 0.217 263)` | `oklch(0.425 0.217 263)` | Last stop of the selected segment gradient (deep). |
| `on-seg` | `oklch(1 0 0)` | `oklch(1 0 0)` | `oklch(1 0 0)` | White text on the selected segment. All three stops are fitted so white meets the text target. |
| `border` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | The rim: the hairline that lets a corner be traced. Decorative, never the thing that models a surface. |
| `panel-fill` | `oklch(0.99 0.005 263 / 0.7)` | `oklch(0.2 0.02 263 / 0.7)` | `oklch(0.35 0.025 263 / 0.7)` | Material: the panel face. |
| `card-fill` | `oklch(0.99 0.005 263 / 0.7)` | `oklch(0.2 0.02 263 / 0.7)` | `oklch(0.35 0.025 263 / 0.7)` | Material: the card face. |
| `control-fill` | `oklch(0.99 0.005 263 / 0.7)` | `oklch(0.2 0.02 263 / 0.7)` | `oklch(0.35 0.025 263 / 0.7)` | Material: the face of buttons and the Prism trigger. |
| `titlebar-fill` | `oklch(0.99 0.005 263 / 0.5)` | `oklch(0.2 0.02 263 / 0.5)` | `oklch(0.35 0.025 263 / 0.5)` | Material: the title bar face. |
| `page-veil` | `oklch(0.99 0.005 263 / 0.3)` | `oklch(0.2 0.02 263 / 0.35)` | `oklch(0.35 0.025 263 / 0.3)` | The page veil over the mesh (class `aur-page`). |
| `panel-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | Material: the panel rim. |
| `card-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | Material: the card rim. |
| `control-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | Material: the control rim. |
| `titlebar-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | Material: the title bar rim or rule. |
| `panel-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | Material: the light side of a panel. |
| `card-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | Material: the light side of a card. |
| `control-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | Material: the light side of a control. |
| `titlebar-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | Material: the light on a title bar. |
| `highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | The light side used by small parts (switch thumbs, chips). |
| `shade` | `oklch(0.32 0.08 263 / 0.3)` | `oklch(0.08 0.071 263 / 0.3)` | `oklch(0.08 0.071 263 / 0.3)` | The dark side used by small parts. |
| `env-1` | `oklch(0.55 0.13 263 / 0.5)` | `oklch(0.42 0.13 263 / 0.55)` | `oklch(0.52 0.13 263 / 0.55)` | Mesh stop at 10%/20%: the brand hue. |
| `env-2` | `oklch(0.59 0.13 303 / 0.5)` | `oklch(0.46 0.13 303 / 0.55)` | `oklch(0.56 0.13 303 / 0.55)` | Mesh stop at 80%/15%: brand hue +40°. |
| `env-3` | `oklch(0.51 0.092 218 / 0.5)` | `oklch(0.38 0.069 218 / 0.55)` | `oklch(0.48 0.087 218 / 0.55)` | Mesh stop at 30%/85%: brand hue minus 45°. |
| `env-4` | `oklch(0.57 0.13 283 / 0.5)` | `oklch(0.44 0.13 283 / 0.55)` | `oklch(0.54 0.13 283 / 0.55)` | Mesh stop at 85%/80%: brand hue +20°. |
| `env-5` | `oklch(0.53 0.13 268 / 0.5)` | `oklch(0.4 0.13 268 / 0.55)` | `oklch(0.5 0.13 268 / 0.55)` | Mesh stop at 50%/50%: the brand hue, so the middle of the room is coloured too. |
| `env-base` | `oklch(0.965 0.017 263)` | `oklch(0.16 0.03 263)` | `oklch(0.4 0.04 263)` | The room under the mesh. |
| `control-shadow-hover` | `inset 0 1px 0 oklch(1 0 0 / 0.6), 0 14px 28px -10px oklch(0.32 0.08 263 / 0.34)` | `inset 0 1px 0 oklch(1 0 0 / 0.16), 0 14px 28px -10px oklch(0.08 0.071 263 / 0.5)` | `inset 0 1px 0 oklch(1 0 0 / 0.16), 0 14px 28px -10px oklch(0.08 0.071 263 / 0.5)` | A control under the pointer. |
| `control-shadow-pressed` | `inset 0 2px 6px oklch(0.32 0.08 263 / 0.25), 0 2px 6px -2px oklch(0.32 0.08 263 / 0.2)` | `inset 0 2px 6px oklch(0.08 0.071 263 / 0.25), 0 2px 6px -2px oklch(0.08 0.071 263 / 0.2)` | `inset 0 2px 6px oklch(0.08 0.071 263 / 0.25), 0 2px 6px -2px oklch(0.08 0.071 263 / 0.2)` | A control being pressed. |
| `control-shadow-selected` | `inset 0 2px 8px oklch(0.32 0.08 263 / 0.3), 0 0 0 1px oklch(0.52 0.243 263 / 0.45)` | `inset 0 2px 8px oklch(0.08 0.071 263 / 0.3), 0 0 0 1px oklch(0.74 0.134 263 / 0.45)` | `inset 0 2px 8px oklch(0.08 0.071 263 / 0.3), 0 0 0 1px oklch(0.8 0.1 263 / 0.45)` | A selected control. |

## Typography

| Family | Stack |
|---|---|
| `display` | "Segoe UI Light", "Helvetica Neue", "Work Sans", Helvetica, Arial, sans-serif |
| `body` | "Segoe UI", "Helvetica Neue", "Work Sans", Helvetica, Arial, sans-serif |
| `mono` | ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `aur-display` | 50px / 1.1 | 300 | display | Hero headlines and the system name. One per view. |
| `aur-title-1` | 38px / 1.2 | 300 | display | Page titles. |
| `aur-title-2` | 28px / 1.2 | 300 | display | Section headings inside a page. |
| `aur-title-3` | 21px / 1.3 | 300 | display | Panel title bars, card titles, dialog titles. Never smaller than body. |
| `aur-body-lg` | 21px / 1.55 | 400 | body | Lead paragraphs under a display line. |
| `aur-body` | 16px / 1.55 | 400 | body | Running text, inputs, table cells. |
| `aur-label` | 16px / 1.3 | 500 | body | Buttons, field labels, tabs, segments, navigation. Sentence case, never tracked capitals. |
| `aur-small` | 12px / 1.45 | 400 | body | Hints, metadata, badges, tooltips. Still meets the text contrast target. |
| `aur-mono` | 14px / 1.45 | 400 | mono | Numerals and readouts: the hue readout, table figures. Tabular figures. |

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
| `radius-control` | `12px` | Buttons, fields, segment tracks, tabs, nav links. |
| `radius-card` | `18px` | Cards, sections, list rows, toasts, title bars inside panels. |
| `radius-panel` | `24px` | Panels, dialogs and the Prism control panel body. |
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

Props for each component are in `Aurora Mesh/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#aurora-mesh).

## Design guide

The system's own guide, as shipped in its `README.md`.

### The idea

The mesh. Neighbouring hues glowing into each other across the whole room, seen through light veils. Spend the boldness on that one idea; keep everything else disciplined.

### Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Aurora Mesh.

- Surfaces are white (L 0.99, chroma 0.006): every drop of colour is in the mesh behind them (`surface-1`, `panel-fill` at alpha 0.7).
- Chroma runs high, about 1.35 of standard. The accent is the brand hue minus 45° under the Analogous model.
- The mesh hues are neighbours, never a rainbow: the brand hue, +40°, minus 45° and +20°, all within 50° of the seed (`env-1` to `env-5`).
- Text contrast is measured where text really lands: on a veil, over the page veil, over the strongest mesh stop. That composite is the ground the engine fits against.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

### Environment

- Five radial stops centred at 10%/20%, 80%/15%, 30%/85%, 85%/80% and 50%/50% of the viewport, over `env-base`.
- Each stop has chroma 0.08 or more at alpha 0.5, at L 0.51 to 0.59 in Light and 0.38 to 0.46 in Dark, and fades over 88% of its radius so neighbours meet in the middle of the room. The mesh covers the whole viewport.
- It animates once on load (2.8s) and then rests.
- The page is a veil too (`page-veil`, class `aur-page`), so the mesh is visible where the work happens.

### Surfaces and material

- Panels: a translucent veil at alpha 0.7 with a 20px backdrop blur.
- Edge: 1px white at 35% (18% in Dark), with a cast shadow that has real reach: 32px down, 64px blur (`panel-shadow`).
- Cards: the same veil. Controls: a veil carrying text in the primary colour (`primary-strong`).
- Corners round; borders hairline.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `aur-m-panel`, `aur-m-card`, `aur-m-section`, `aur-m-titlebar`, `aur-m-control`, `aur-m-field` and `aur-m-overlay`; put the same classes on your own elements to make them of the same stuff.

### Typography

A hairline display set wide: Segoe UI Light, then Helvetica Neue, at weight 300 with 0.02em tracking, over a regular sans body. The weight is the voice. Scale ratio 1.333, body leading 1.55.

- Families: `display`: "Segoe UI Light", "Helvetica Neue", "Work Sans", Helvetica, Arial, sans-serif; `body`: "Segoe UI", "Helvetica Neue", "Work Sans", Helvetica, Arial, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- Hosted faces, loaded by `bundle.css` from Google Fonts: Work Sans (Google Fonts, 300 to 600): the fallback that keeps the hairline display on systems without Segoe UI Light or Helvetica Neue.
- Set text with the type classes: `aur-display` for hero lines, `aur-title-1` to `aur-title-3` for headings and title bars, `aur-body-lg` for leads, `aur-body` for running text, `aur-label` for controls, `aur-small` for hints and metadata, `aur-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

### Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` 12px, `radius-card` 18px, `radius-panel` 24px, `radius-pill` for badges and tracks.

### Modes

- Light: veils of near-white over a bright mesh.
- Dark: dark veils (L 0.20) over a mesh at L 0.38 to 0.46.
- Hybrid: a dusk mode, light text on a mid-tone ground at L 0.40.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

### States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover thickens the veil and lengthens the cast shadow; pressed thins it and sinks 1px; selected carries a `primary-strong` hairline and label.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off, including the mesh entrance.

### The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous uses this system's own minus 45° step. Split-comp (+150°) and Complement (+180°) work as in the rest of the family. The mesh always stays within 50° of the brand hue.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/aurora-mesh`.

### Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>AuroraMesh.engine.restore()</script>
```

Wrap the page in `aur-env` (the environment background) and the working area in `aur-page` (the page veil), then use the components from `window.AuroraMesh`. Mount `AuroraMesh.PrismPanel` once. To drive the theme from your own code, call `AuroraMesh.engine.set({ hue: 145 })` or `AuroraMesh.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

### Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

### Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

### Do not

- A rainbow, or a mesh confined to the corners with white in the middle.
- Opaque cards that cover the mesh.
- Heavy display weights.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

### Decisions where the brief left room

- The family panel defines Analogous as +30°; this system's brief sets its accent at minus 45°, so its Analogous model uses minus 45°.
- Work Sans 300 is loaded as a final fallback so the hairline display survives on systems without Segoe UI Light or Helvetica Neue Light. It is an addition to the brief.
- Under a fixed palette the mesh is drawn from the palette's two anchor hues and the hues between them.
