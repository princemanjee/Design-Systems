# Hyperreal 3D

> Light on physical objects: every panel, card and control is a slab with visible depth in a lit studio.

**[Download Hyperreal 3D.zip](https://github.com/princemanjee/Design-Systems/raw/main/Hyperreal%203D.zip)** (233 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#hyperreal-3d) · [All design systems](../README.md)

![Hyperreal 3D cover](../previews/hyperreal-3d.png)

Hyperreal 3D is a brand-neutral design system of light on physical objects: every panel, card and control is a slab with visible depth, standing in a lit studio. Set the hue in the Prism control panel and the room and the objects re-colour together.

## At a glance

| | |
|---|---|
| Folder in the zip | `Hyperreal 3D/` |
| Themes | Light, Dark, Hybrid |
| Components | 23 |
| Runtime | React 18, global `window.Hyperreal3D` |
| Colour tokens | 58 |
| Type families | `display`, `body`, `mono` |

## How to use it

1. Download [`Hyperreal 3D.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Hyperreal%203D.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.Hyperreal3D` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Use |
|---|---|---|---|---|
| `bg` | `oklch(0.86 0.035 263)` | `oklch(0.21 0.04 263)` | `oklch(0.43 0.04 263)` | The environment ground behind everything. Never set text directly on it in translucent systems; text sits on a surface. |
| `surface-1` | `oklch(0.985 0.007 263)` | `oklch(0.25 0.02 263)` | `oklch(0.43 0.02 263)` | Panel and card faces. Primary, secondary and muted text all meet the contrast target on it. |
| `surface-2` | `oklch(0.97 0.008 263)` | `oklch(0.27 0.02 263)` | `oklch(0.44 0.02 263)` | Second surface step: wells, selected tabs, nested faces. |
| `surface-3` | `oklch(0.95 0.012 263)` | `oklch(0.2 0.024 263)` | `oklch(0.38 0.024 263)` | Third surface step: field wells, table row hover, neutral badges. |
| `text` | `oklch(0.25 0.04 263)` | `oklch(0.97 0.01 263)` | `oklch(0.97 0.01 263)` | Primary text on surface-1, surface-2 and surface-3. 4.5:1 or better (7:1 at AAA) in every mode. |
| `text-2` | `oklch(0.375 0.036 263)` | `oklch(0.885 0.012 263)` | `oklch(0.9 0.012 263)` | Secondary text: body copy under titles, labels, table headers. Same contrast floor as text. |
| `text-muted` | `oklch(0.5 0.032 263)` | `oklch(0.8 0.015 263)` | `oklch(0.83 0.015 263)` | Muted text: hints, metadata, the Prism panel section labels. Still meets the body text floor. |
| `border-strong` | `oklch(0.6 0.04 263)` | `oklch(0.66 0.04 263)` | `oklch(0.715 0.04 263)` | Interface edges that must be seen: field outlines, checkbox and radio boxes, slider tracks, table header rule. 3:1 on every surface (4.5:1 at AAA). |
| `primary` | `oklch(0.52 0.198 263)` | `oklch(0.74 0.134 263)` | `oklch(0.8 0.1 263)` | The brand fill: primary buttons, checked boxes, switch tracks, slider fill. Carries on-primary text. |
| `on-primary` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | Text and icons on primary and primary-hover. |
| `primary-hover` | `oklch(0.47 0.198 263)` | `oklch(0.79 0.106 263)` | `oklch(0.85 0.074 263)` | Primary fill on hover. Keeps on-primary at the text target. |
| `primary-strong` | `oklch(0.44 0.198 263)` | `oklch(0.82 0.09 263)` | `oklch(0.88 0.058 263)` | Primary as text: links, ghost buttons, selected tab labels. Meets the text target on every surface. |
| `primary-soft` | `oklch(0.92 0.038 263)` | `oklch(0.3 0.069 263)` | `oklch(0.3 0.069 263)` | A quiet primary tint: selected rows, primary badges, avatar discs. Carries on-primary-soft. |
| `on-primary-soft` | `oklch(0.44 0.198 263)` | `oklch(0.82 0.09 263)` | `oklch(0.88 0.058 263)` | Text on primary-soft. |
| `accent` | `oklch(0.63 0.198 293)` | `oklch(0.8 0.111 293)` | `oklch(0.84 0.087 293)` | The second hue, set by the mixing model. Use for emphasis that is not an action: highlights, charts, the second light. |
| `on-accent` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | Text on accent. |
| `success` | `oklch(0.54 0.134 155)` | `oklch(0.68 0.14 155)` | `oklch(0.68 0.14 155)` | Success fill: toast marks, confirmed states. Pair with a word, never colour alone. |
| `on-success` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | Text on success. |
| `success-soft` | `oklch(0.93 0.05 155)` | `oklch(0.3 0.05 155)` | `oklch(0.3 0.05 155)` | Success tint behind success-ink. |
| `success-ink` | `oklch(0.45 0.112 155)` | `oklch(0.84 0.112 155)` | `oklch(0.84 0.112 155)` | Success text and badge labels, on success-soft and on surfaces. |
| `warning` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | Warning fill. |
| `on-warning` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | Text on warning. |
| `warning-soft` | `oklch(0.93 0.048 65)` | `oklch(0.3 0.05 65)` | `oklch(0.3 0.05 65)` | Warning tint behind warning-ink. |
| `warning-ink` | `oklch(0.45 0.102 65)` | `oklch(0.84 0.116 65)` | `oklch(0.84 0.116 65)` | Warning text and badge labels. |
| `danger` | `oklch(0.56 0.19 17)` | `oklch(0.68 0.19 17)` | `oklch(0.68 0.19 17)` | Danger fill: destructive buttons. |
| `on-danger` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.05 263)` | `oklch(0.22 0.05 263)` | Text on danger. |
| `danger-soft` | `oklch(0.93 0.036 17)` | `oklch(0.3 0.05 17)` | `oklch(0.3 0.05 17)` | Danger tint behind danger-ink. |
| `danger-ink` | `oklch(0.45 0.152 17)` | `oklch(0.84 0.088 17)` | `oklch(0.84 0.088 17)` | Danger text, invalid field hints and outlines. |
| `focus` | `oklch(0.5 0.198 263)` | `oklch(0.8 0.1 263)` | `oklch(0.8 0.1 263)` | The focus ring: 2px solid, offset from the control. 3:1 on every surface it can land on (4.5:1 at AAA). |
| `seg-bright` | `oklch(0.575 0.218 263)` | `oklch(0.575 0.218 263)` | `oklch(0.575 0.218 263)` | First stop of the selected segment gradient (bright). |
| `seg-mid` | `oklch(0.525 0.198 263)` | `oklch(0.525 0.198 263)` | `oklch(0.525 0.198 263)` | Middle stop of the selected segment gradient (primary). |
| `seg-deep` | `oklch(0.425 0.198 263)` | `oklch(0.425 0.198 263)` | `oklch(0.425 0.198 263)` | Last stop of the selected segment gradient (deep). |
| `on-seg` | `oklch(1 0 0)` | `oklch(1 0 0)` | `oklch(1 0 0)` | White text on the selected segment. All three stops are fitted so white meets the text target. |
| `border` | `oklch(0.7 0.02 263)` | `oklch(0.5 0.02 263)` | `oklch(0.5 0.02 263)` | The rim: the hairline that lets a corner be traced. Decorative, never the thing that models a surface. |
| `panel-fill` | `oklch(0.985 0.007 263)` | `oklch(0.25 0.02 263)` | `oklch(0.43 0.02 263)` | Material: the panel face. |
| `card-fill` | `oklch(0.985 0.007 263)` | `oklch(0.25 0.02 263)` | `oklch(0.43 0.02 263)` | Material: the card face. |
| `control-fill` | `oklch(0.97 0.008 263)` | `oklch(0.27 0.02 263)` | `oklch(0.44 0.02 263)` | Material: the face of buttons and the Prism trigger. |
| `titlebar-fill` | `oklch(0.985 0.007 263)` | `oklch(0.25 0.02 263)` | `oklch(0.43 0.02 263)` | Material: the title bar face. |
| `panel-edge` | `oklch(0.7 0.02 263)` | `oklch(0.5 0.02 263)` | `oklch(0.5 0.02 263)` | Material: the panel rim. |
| `card-edge` | `oklch(0.7 0.02 263)` | `oklch(0.5 0.02 263)` | `oklch(0.5 0.02 263)` | Material: the card rim. |
| `control-edge` | `oklch(0.7 0.02 263)` | `oklch(0.5 0.02 263)` | `oklch(0.5 0.02 263)` | Material: the control rim. |
| `titlebar-edge` | `oklch(0.7 0.02 263)` | `oklch(0.5 0.02 263)` | `oklch(0.5 0.02 263)` | Material: the title bar rim or rule. |
| `panel-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.45)` | Material: the light side of a panel. |
| `card-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.45)` | Material: the light side of a card. |
| `control-highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.45)` | Material: the light side of a control. |
| `titlebar-highlight` | `oklch(1 0 0 / 0.85)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | Material: the light on a title bar. |
| `highlight` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.45)` | The light side used by small parts (switch thumbs, chips). |
| `shade` | `oklch(0 0 0 / 0.18)` | `oklch(0 0 0 / 0.4)` | `oklch(0 0 0 / 0.32)` | The dark side used by small parts. |
| `side-light` | `oklch(0.5 0.03 263)` | `oklch(0.72 0.03 263)` | `oklch(0.72 0.03 263)` | What the top side of a slab mixes toward: it darkens a white plate slightly in Light and lifts a dark one in Dark. |
| `side-dark` | `oklch(0.16 0.03 263)` | `oklch(0.06 0.03 263)` | `oklch(0.06 0.03 263)` | What the left side mixes toward, darkening toward the floor. |
| `env-1` | `oklch(0.94 0.028 263)` | `oklch(0.3 0.032 263)` | `oklch(0.52 0.032 263)` | Studio wall at the ceiling. |
| `env-2` | `oklch(0.78 0.042 263)` | `oklch(0.12 0.048 263)` | `oklch(0.34 0.048 263)` | Studio wall at the horizon, two thirds down. |
| `env-3` | `oklch(0.83 0.035 263)` | `oklch(0.16 0.04 263)` | `oklch(0.38 0.04 263)` | Studio floor at the horizon. |
| `env-4` | `oklch(0.79 0.035 263)` | `oklch(0.13 0.04 263)` | `oklch(0.35 0.04 263)` | Studio floor at the bottom of the view. |
| `env-5` | `oklch(0.99 0.005 263 / 0.85)` | `oklch(0.42 0.01 263 / 0.55)` | `oklch(0.64 0.01 263 / 0.55)` | The band of light along the top of the studio. |
| `control-shadow-hover` | `1px 1px 1px oklch(0.2 0.04 263 / 0.35), 2px 4px 4px oklch(0.2 0.04 263 / 0.3), 5px 10px 10px oklch(0.2 0.04 263 / 0.25), 13px 26px 26px oklch(0.2 0.04 263 / 0.2)` | `1px 1px 1px oklch(0.04 0.04 263 / 0.35), 2px 4px 4px oklch(0.04 0.04 263 / 0.3), 5px 10px 10px oklch(0.04 0.04 263 / 0.25), 13px 26px 26px oklch(0.04 0.04 263 / 0.2)` | `1px 1px 1px oklch(0.04 0.04 263 / 0.35), 2px 4px 4px oklch(0.04 0.04 263 / 0.3), 5px 10px 10px oklch(0.04 0.04 263 / 0.25), 13px 26px 26px oklch(0.04 0.04 263 / 0.2)` | A control under the pointer. |
| `control-shadow-pressed` | `0px 0px 0px oklch(0.2 0.04 263 / 0.35), 1px 1px 1px oklch(0.2 0.04 263 / 0.3), 2px 3px 3px oklch(0.2 0.04 263 / 0.25), 4px 8px 8px oklch(0.2 0.04 263 / 0.2)` | `0px 0px 0px oklch(0.04 0.04 263 / 0.35), 1px 1px 1px oklch(0.04 0.04 263 / 0.3), 2px 3px 3px oklch(0.04 0.04 263 / 0.25), 4px 8px 8px oklch(0.04 0.04 263 / 0.2)` | `0px 0px 0px oklch(0.04 0.04 263 / 0.35), 1px 1px 1px oklch(0.04 0.04 263 / 0.3), 2px 3px 3px oklch(0.04 0.04 263 / 0.25), 4px 8px 8px oklch(0.04 0.04 263 / 0.2)` | A control being pressed. |
| `control-shadow-selected` | `0px 0px 0px oklch(0.2 0.04 263 / 0.35), 0px 1px 1px oklch(0.2 0.04 263 / 0.3), 1px 2px 2px oklch(0.2 0.04 263 / 0.25), 3px 6px 6px oklch(0.2 0.04 263 / 0.2)` | `0px 0px 0px oklch(0.04 0.04 263 / 0.35), 0px 1px 1px oklch(0.04 0.04 263 / 0.3), 1px 2px 2px oklch(0.04 0.04 263 / 0.25), 3px 6px 6px oklch(0.04 0.04 263 / 0.2)` | `0px 0px 0px oklch(0.04 0.04 263 / 0.35), 0px 1px 1px oklch(0.04 0.04 263 / 0.3), 1px 2px 2px oklch(0.04 0.04 263 / 0.25), 3px 6px 6px oklch(0.04 0.04 263 / 0.2)` | A selected control. |

## Typography

| Family | Stack |
|---|---|
| `display` | "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif |
| `body` | "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif |
| `mono` | ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `hyp-display` | 49px / 1.1 | 700 | display | Hero headlines and the system name. One per view. |
| `hyp-title-1` | 31px / 1.2 | 700 | display | Page titles. |
| `hyp-title-2` | 25px / 1.2 | 700 | display | Section headings inside a page. |
| `hyp-title-3` | 20px / 1.3 | 700 | display | Panel title bars, card titles, dialog titles. Never smaller than body. |
| `hyp-body-lg` | 20px / 1.5 | 400 | body | Lead paragraphs under a display line. |
| `hyp-body` | 16px / 1.5 | 400 | body | Running text, inputs, table cells. |
| `hyp-label` | 16px / 1.3 | 600 | body | Buttons, field labels, tabs, segments, navigation. Sentence case, never tracked capitals. |
| `hyp-small` | 13px / 1.45 | 400 | body | Hints, metadata, badges, tooltips. Still meets the text contrast target. |
| `hyp-mono` | 14px / 1.45 | 400 | mono | Numerals and readouts: the hue readout, table figures. Tabular figures. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `6px` | Hairline gaps: badge dot to label, segment rail padding. |
| `space-2` | `12px` | Icon to label, tight stacks. |
| `space-3` | `18px` | Gaps between related controls. |
| `space-4` | `24px` | Default gap between fields; card inner rhythm. |
| `space-5` | `32px` | Card and section padding; gaps between cards. |
| `space-6` | `44px` | Panel padding; gaps between panels. |
| `space-7` | `64px` | Space between page sections. |
| `space-8` | `88px` | Page margins on wide screens. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-control` | `8px` | Buttons, fields, segment tracks, tabs, nav links. |
| `radius-card` | `10px` | Cards, sections, list rows, toasts, title bars inside panels. |
| `radius-panel` | `14px` | Panels, dialogs and the Prism control panel body. |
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

Props for each component are in `Hyperreal 3D/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#hyperreal-3d).

## Design guide

The system's own guide, as shipped in its `README.md`.

### The idea

Light on a physical object. Every object has width, height and visible depth; an object with no perceivable depth is 2D and does not belong here. Spend the boldness on that one idea; keep everything else disciplined.

### Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Hyperreal 3D.

- Near-white glossy faces (L 0.985, a hair of the brand hue) standing in a coloured room, so they read as white plates (`surface-1`). In Dark the faces sit at L 0.20 to 0.27.
- Chroma slightly raised, about 1.1 of standard. The accent is analogous, +30°.
- Sides take the face's own hue, mixed toward `side-light` on the top face and toward `side-dark` on the left face, darkening toward the floor.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

### Environment

- A studio: a wall meeting a floor at a horizon two thirds of the way down (`env-1` to `env-2`, then `env-3` to `env-4`), with a band of light along the top (`env-5`).
- Light studio: the wall runs L 0.94 at the ceiling to 0.78 at the floor. Dark studio: about L 0.30 to 0.12. The light studio is a real room, not the dark one inverted.
- The page takes the studio light falling down it. No ruled grid.

### Surfaces and material

- Every box is a slab seen from a camera high and to the left: its top face and its left face show as slivers beside the front face, the same on every object.
- Depth by object: panels 8px thick, sections 7, cards 6, title bars 5, controls 4. The nearer and smaller the object, the thinner the plate. Each lands on a contact shadow.
- Faces carry a bevel pair (`bevel`): white at 60% along the top edge and black at 18% along the bottom in Light; white at 35% and black at 40% in Dark.
- Four stacked shadows at 2, 6, 16 and 40px blur with alphas 0.35, 0.30, 0.25 and 0.20 (`panel-shadow`), scaled down for smaller objects.
- Title bars float: they stand off their box by 2% (at least 6px), sit higher, cast a deeper shadow (`titlebar-shadow`), take a specular bloom at the top-left corner (`titlebar-highlight`), and their lettering is extruded in three 1px steps.
- Fields are recessed: the far inner walls show, lit from the top.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `hyp-m-panel`, `hyp-m-card`, `hyp-m-section`, `hyp-m-titlebar`, `hyp-m-control`, `hyp-m-field` and `hyp-m-overlay`; put the same classes on your own elements to make them of the same stuff.

### Typography

A system sans with strong weight contrast: Segoe UI, then system-ui. Display 700 over regular body. Title text is never smaller than content text. Scale ratio 1.25, body leading 1.5.

- Families: `display`: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif; `body`: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- No web fonts: the stack is the system faces named above.
- Set text with the type classes: `hyp-display` for hero lines, `hyp-title-1` to `hyp-title-3` for headings and title bars, `hyp-body-lg` for leads, `hyp-body` for running text, `hyp-label` for controls, `hyp-small` for hints and metadata, `hyp-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

### Spacing and radii

- Spacing steps `space-1` to `space-8`: 6, 12, 18, 24, 32, 44, 64, 88px. This is the airiest scale in the family: labels sit above their controls with `space-2` between, and objects keep `space-5` apart so their sides and contact shadows have room.
- Radii: `radius-control` 8px, `radius-card` 10px, `radius-panel` 14px, `radius-pill` for badges and tracks.

### Modes

- Light: white plates in a pale coloured studio.
- Dark: faces at L 0.25 in a studio running L 0.30 to 0.12, the top faces catching the light.
- Hybrid: a dusk mode, light text on mid-tone faces in a studio around L 0.40.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

### States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover lifts a control: the plate thickens to 5px and the face comes 1px toward you. Pressed pushes the face back until the plate is 1px thick. Selected sits pressed with a `primary-soft` face.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

### The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous is +30°, as in the family panel. Split-comp (+150°) and Complement (+180°) work as elsewhere.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/hyperreal-3d`.

### Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Hyperreal3D.engine.restore()</script>
```

Wrap the page in `hyp-env` (the environment background), then use the components from `window.Hyperreal3D`. Mount `Hyperreal3D.PrismPanel` once. To drive the theme from your own code, call `Hyperreal3D.engine.set({ hue: 145 })` or `Hyperreal3D.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

### Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

### Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

### Do not

- Flat sheets with a drop shadow passed off as 3D.
- Cramped controls and labels.
- Faint shadows that do not lift an object off its surface.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

### Decisions where the brief left room

- The slab sides are drawn with two pseudo-elements on every material object, so a consumer's own `::before` and `::after` on those elements will be overridden. Wrap your content instead.
- Scrolling containers hold their slab on an outer element and scroll an inner one, so the sides are never clipped.
