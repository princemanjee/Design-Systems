# Prism

> Thick bevelled glass in a graded room under two coloured lights: deep, wet and lit.

**[Download Prism.zip](https://github.com/princemanjee/Design-Systems/raw/main/Prism.zip)** (243 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#prism) · [All design systems](../README.md)

![Prism cover](../previews/prism.png)

Prism is a brand-neutral design system of thick bevelled glass in a graded room under two coloured lights: deep, wet and lit. It is the system the Prism control panel comes from. Set the hue and the room, the lights and the glass re-colour together.

## At a glance

| | |
|---|---|
| Folder in the zip | `Prism/` |
| Themes | Light, Dark, Hybrid, Neo |
| Components | 23 |
| Runtime | React 18, global `window.Prism` |
| Colour tokens | 59 |
| Type families | `display`, `body`, `mono` |

## How to use it

1. Download [`Prism.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Prism.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.Prism` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Neo | Use |
|---|---|---|---|---|---|
| `bg` | `oklch(0.97 0.014 263)` | `oklch(0.175 0.05 263)` | `oklch(0.36 0.05 263)` | `oklch(0.9 0.025 75)` | The environment ground behind everything. Never set text directly on it in translucent systems; text sits on a surface. |
| `surface-1` | `oklch(0.99 0.005 263)` | `oklch(0.28 0.05 263)` | `oklch(0.42 0.05 263)` | `oklch(0.9 0.025 75)` | Panel and card faces. Primary, secondary and muted text all meet the contrast target on it. |
| `surface-2` | `oklch(0.97 0.005 263)` | `oklch(0.32 0.05 263)` | `oklch(0.46 0.05 263)` | `oklch(0.875 0.028 75)` | Second surface step: wells, selected tabs, nested faces. |
| `surface-3` | `oklch(0.95 0.005 263)` | `oklch(0.36 0.05 263)` | `oklch(0.5 0.05 263)` | `oklch(0.85 0.03 75)` | Third surface step: field wells, table row hover, neutral badges. |
| `text` | `oklch(0.25 0.07 263)` | `oklch(0.97 0.01 263)` | `oklch(0.97 0.01 263)` | `oklch(0.25 0.05 263)` | Primary text on surface-1, surface-2 and surface-3. 4.5:1 or better (7:1 at AAA) in every mode. |
| `text-2` | `oklch(0.317 0.063 263)` | `oklch(0.885 0.012 263)` | `oklch(0.895 0.012 263)` | `oklch(0.353 0.045 263)` | Secondary text: body copy under titles, labels, table headers. Same contrast floor as text. |
| `text-muted` | `oklch(0.385 0.056 263)` | `oklch(0.8 0.015 263)` | `oklch(0.82 0.015 263)` | `oklch(0.455 0.04 263)` | Muted text: hints, metadata, the Prism panel section labels. Still meets the body text floor. |
| `border-strong` | `oklch(0.54 0.04 263)` | `oklch(0.66 0.04 263)` | `oklch(0.705 0.04 263)` | `oklch(0.55 0.04 263)` | Interface edges that must be seen: field outlines, checkbox and radio boxes, slider tracks, table header rule. 3:1 on every surface (4.5:1 at AAA). |
| `primary` | `oklch(0.5 0.198 263)` | `oklch(0.66 0.18 263)` | `oklch(0.74 0.134 263)` | `oklch(0.5 0.198 263)` | The brand fill: primary buttons, checked boxes, switch tracks, slider fill. Carries on-primary text. |
| `on-primary` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.985 0.006 263)` | Text and icons on primary and primary-hover. |
| `primary-hover` | `oklch(0.45 0.198 263)` | `oklch(0.71 0.151 263)` | `oklch(0.79 0.106 263)` | `oklch(0.45 0.198 263)` | Primary fill on hover. Keeps on-primary at the text target. |
| `primary-strong` | `oklch(0.4 0.198 263)` | `oklch(0.74 0.134 263)` | `oklch(0.82 0.09 263)` | `oklch(0.42 0.198 263)` | Primary as text: links, ghost buttons, selected tab labels. Meets the text target on every surface. |
| `primary-soft` | `oklch(0.92 0.038 263)` | `oklch(0.3 0.069 263)` | `oklch(0.3 0.069 263)` | `oklch(0.92 0.038 263)` | A quiet primary tint: selected rows, primary badges, avatar discs. Carries on-primary-soft. |
| `on-primary-soft` | `oklch(0.4 0.198 263)` | `oklch(0.74 0.134 263)` | `oklch(0.82 0.09 263)` | `oklch(0.42 0.198 263)` | Text on primary-soft. |
| `accent` | `oklch(0.56 0.198 293)` | `oklch(0.72 0.161 293)` | `oklch(0.8 0.111 293)` | `oklch(0.575 0.198 293)` | The second hue, set by the mixing model. Use for emphasis that is not an action: highlights, charts, the second light. |
| `on-accent` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.985 0.006 263)` | Text on accent. |
| `success` | `oklch(0.54 0.134 155)` | `oklch(0.68 0.14 155)` | `oklch(0.68 0.14 155)` | `oklch(0.54 0.134 155)` | Success fill: toast marks, confirmed states. Pair with a word, never colour alone. |
| `on-success` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.985 0.006 263)` | Text on success. |
| `success-soft` | `oklch(0.93 0.05 155)` | `oklch(0.3 0.05 155)` | `oklch(0.3 0.05 155)` | `oklch(0.93 0.05 155)` | Success tint behind success-ink. |
| `success-ink` | `oklch(0.375 0.093 155)` | `oklch(0.84 0.112 155)` | `oklch(0.84 0.112 155)` | `oklch(0.445 0.111 155)` | Success text and badge labels, on success-soft and on surfaces. |
| `warning` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | `oklch(0.8 0.15 65)` | Warning fill. |
| `on-warning` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | Text on warning. |
| `warning-soft` | `oklch(0.93 0.048 65)` | `oklch(0.3 0.05 65)` | `oklch(0.3 0.05 65)` | `oklch(0.93 0.048 65)` | Warning tint behind warning-ink. |
| `warning-ink` | `oklch(0.39 0.088 65)` | `oklch(0.84 0.116 65)` | `oklch(0.84 0.116 65)` | `oklch(0.45 0.102 65)` | Warning text and badge labels. |
| `danger` | `oklch(0.56 0.19 17)` | `oklch(0.68 0.19 17)` | `oklch(0.68 0.19 17)` | `oklch(0.56 0.19 17)` | Danger fill: destructive buttons. |
| `on-danger` | `oklch(0.985 0.006 263)` | `oklch(0.22 0.06 263)` | `oklch(0.22 0.06 263)` | `oklch(0.985 0.006 263)` | Text on danger. |
| `danger-soft` | `oklch(0.93 0.036 17)` | `oklch(0.3 0.05 17)` | `oklch(0.3 0.05 17)` | `oklch(0.93 0.036 17)` | Danger tint behind danger-ink. |
| `danger-ink` | `oklch(0.405 0.152 17)` | `oklch(0.84 0.088 17)` | `oklch(0.84 0.088 17)` | `oklch(0.45 0.152 17)` | Danger text, invalid field hints and outlines. |
| `focus` | `oklch(0.5 0.198 263)` | `oklch(0.8 0.1 263)` | `oklch(0.8 0.1 263)` | `oklch(0.5 0.198 263)` | The focus ring: 2px solid, offset from the control. 3:1 on every surface it can land on (4.5:1 at AAA). |
| `seg-bright` | `oklch(0.56 0.218 263)` | `oklch(0.575 0.218 263)` | `oklch(0.575 0.218 263)` | `oklch(0.56 0.218 263)` | First stop of the selected segment gradient (bright). |
| `seg-mid` | `oklch(0.51 0.198 263)` | `oklch(0.525 0.198 263)` | `oklch(0.525 0.198 263)` | `oklch(0.51 0.198 263)` | Middle stop of the selected segment gradient (primary). |
| `seg-deep` | `oklch(0.41 0.198 263)` | `oklch(0.425 0.198 263)` | `oklch(0.425 0.198 263)` | `oklch(0.41 0.198 263)` | Last stop of the selected segment gradient (deep). |
| `on-seg` | `oklch(1 0 0)` | `oklch(1 0 0)` | `oklch(1 0 0)` | `oklch(1 0 0)` | White text on the selected segment. All three stops are fitted so white meets the text target. |
| `border` | `oklch(1 0 0 / 0.55)` | `oklch(1 0 0 / 0.16)` | `oklch(1 0 0 / 0.16)` | `oklch(0.3 0.02 70 / 0.12)` | The rim: the hairline that lets a corner be traced. Decorative, never the thing that models a surface. |
| `panel-fill` | `oklch(0.99 0.005 263 / 0.55)` | `oklch(0.28 0.05 263 / 0.5)` | `oklch(0.42 0.05 263 / 0.45)` | `oklch(0.9 0.025 75)` | Material: the panel face. |
| `card-fill` | `oklch(0.99 0.005 263 / 0.65)` | `oklch(0.28 0.05 263 / 0.6)` | `oklch(0.42 0.05 263 / 0.55)` | `oklch(0.9 0.025 75)` | Material: the card face. |
| `control-fill` | `oklch(0.99 0.005 263 / 0.7)` | `oklch(0.28 0.05 263 / 0.65)` | `oklch(0.42 0.05 263 / 0.6)` | `oklch(0.9 0.025 75)` | Material: the face of buttons and the Prism trigger. |
| `titlebar-fill` | `oklch(0.99 0.005 263 / 0.2)` | `oklch(0.28 0.05 263 / 0.2)` | `oklch(0.42 0.05 263 / 0.2)` | `oklch(0.9 0.025 75)` | Material: the title bar face. |
| `section-fill` | `oklch(0.5 0.198 263 / 0.2)` | `oklch(0.42 0.198 263 / 0.2)` | `oklch(0.42 0.198 263 / 0.2)` | `oklch(0.875 0.028 75)` | Sections: the primary at 20%. |
| `section-nested-fill` | `oklch(0.56 0.198 293 / 0.36)` | `oklch(0.4 0.198 293 / 0.36)` | `oklch(0.4 0.198 293 / 0.36)` | `oklch(0.85 0.03 75)` | Nested sections: the accent at 36%. |
| `panel-edge` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | `oklch(0.3 0.02 70 / 0.12)` | Material: the panel rim. |
| `card-edge` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | `oklch(0.3 0.02 70 / 0.12)` | Material: the card rim. |
| `control-edge` | `oklch(1 0 0 / 0.6)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.18)` | `oklch(0.3 0.02 70 / 0.12)` | Material: the control rim. |
| `titlebar-edge` | `oklch(1 0 0 / 0.4)` | `oklch(1 0 0 / 0.12)` | `oklch(1 0 0 / 0.12)` | `oklch(0.3 0.02 70 / 0.12)` | Material: the title bar rim or rule. |
| `panel-highlight` | `oklch(1 0 0 / 0.7)` | `oklch(1 0 0 / 0.28)` | `oklch(1 0 0 / 0.4)` | `oklch(0.975 0.012 75 / 0.9)` | Material: the light side of a panel. |
| `card-highlight` | `oklch(1 0 0 / 0.7)` | `oklch(1 0 0 / 0.28)` | `oklch(1 0 0 / 0.4)` | `oklch(0.975 0.012 75 / 0.9)` | Material: the light side of a card. |
| `control-highlight` | `oklch(1 0 0 / 0.7)` | `oklch(1 0 0 / 0.28)` | `oklch(1 0 0 / 0.4)` | `oklch(0.975 0.012 75 / 0.9)` | Material: the light side of a control. |
| `titlebar-highlight` | `oklch(1 0 0 / 0.3)` | `oklch(1 0 0 / 0.12)` | `oklch(1 0 0 / 0.16)` | `oklch(0.975 0.012 75 / 0.9)` | Material: the light on a title bar. |
| `highlight` | `oklch(1 0 0 / 0.7)` | `oklch(1 0 0 / 0.28)` | `oklch(1 0 0 / 0.4)` | `oklch(0.975 0.012 75 / 0.9)` | The light side used by small parts (switch thumbs, chips). |
| `shade` | `oklch(0.22 0.05 263 / 0.18)` | `oklch(0.05 0.05 263 / 0.5)` | `oklch(0.05 0.05 263 / 0.35)` | `oklch(0.68 0.035 70 / 0.55)` | The dark side used by small parts. |
| `env-1` | `oklch(0.97 0.014 263)` | `oklch(0.175 0.05 263)` | `oklch(0.36 0.05 263)` | `oklch(0.9 0.025 75)` | Room gradient stop 1 (brand hue). |
| `env-2` | `oklch(0.955 0.02 275)` | `oklch(0.195 0.05 275)` | `oklch(0.38 0.05 275)` | `oklch(0.9 0.025 75)` | Room gradient stop 2 (hue +12° under Analogous). |
| `env-3` | `oklch(0.94 0.02 287)` | `oklch(0.215 0.05 287)` | `oklch(0.4 0.05 287)` | `oklch(0.9 0.025 75)` | Room gradient stop 3 (hue +24°). |
| `env-4` | `oklch(0.925 0.02 299)` | `oklch(0.235 0.05 299)` | `oklch(0.42 0.05 299)` | `oklch(0.9 0.025 75)` | Room gradient stop 4 (hue +36°). |
| `env-5` | `oklch(0.5 0.198 263 / 0.19)` | `oklch(0.6 0.198 263 / 0.19)` | `oklch(0.6 0.198 263 / 0.19)` | `oklch(0.9 0.025 75 / 0)` | The primary light at 20% 0%, alpha 0.19. |
| `env-6` | `oklch(0.56 0.198 293 / 0.19)` | `oklch(0.6 0.198 293 / 0.19)` | `oklch(0.6 0.198 293 / 0.19)` | `oklch(0.9 0.025 75 / 0)` | The accent light at 80% 100%, alpha 0.19. |
| `control-shadow-hover` | `inset 0 1px 1px oklch(1 0 0 / 0.7), inset 0 2px 4px oklch(1 0 0 / 0.3), inset 0 -1px 1px oklch(0.22 0.05 263 / 0.18), 0 2px 6px oklch(0.22 0.05 263 / 0.18), 0 4px 12px oklch(0.22 0.05 263 / 0.2), 0 0 60px oklch(0.5 0.198 263 / 0.24)` | `inset 0 1px 1px oklch(1 0 0 / 0.28), inset 0 2px 4px oklch(1 0 0 / 0.12), inset 0 -1px 1px oklch(0.05 0.05 263 / 0.5), 0 2px 6px oklch(0.05 0.05 263 / 0.49), 0 4px 12px oklch(0.05 0.05 263 / 0.51), 0 0 60px oklch(0.66 0.18 263 / 0.3)` | `inset 0 1px 1px oklch(1 0 0 / 0.4), inset 0 2px 4px oklch(1 0 0 / 0.16), inset 0 -1px 1px oklch(0.05 0.05 263 / 0.35), 0 2px 6px oklch(0.05 0.05 263 / 0.34), 0 4px 12px oklch(0.05 0.05 263 / 0.36), 0 0 60px oklch(0.74 0.134 263 / 0.3)` | `7px 7px 14px oklch(0.68 0.035 70 / 0.55), -7px -7px 14px oklch(0.975 0.012 75 / 0.9)` | A control under the pointer. |
| `control-shadow-pressed` | `inset 0 2px 4px oklch(0.22 0.05 263 / 0.28), inset 0 -1px 1px oklch(1 0 0 / 0.3), 0 0 60px oklch(0.5 0.198 263 / 0.16)` | `inset 0 2px 4px oklch(0.05 0.05 263 / 0.6), inset 0 -1px 1px oklch(1 0 0 / 0.12), 0 0 60px oklch(0.66 0.18 263 / 0.22)` | `inset 0 2px 4px oklch(0.05 0.05 263 / 0.45), inset 0 -1px 1px oklch(1 0 0 / 0.16), 0 0 60px oklch(0.74 0.134 263 / 0.22)` | `inset 4px 4px 8px oklch(0.68 0.035 70 / 0.55), inset -4px -4px 8px oklch(0.975 0.012 75 / 0.9)` | A control being pressed. |
| `control-shadow-selected` | `inset 0 2px 6px oklch(0.22 0.05 263 / 0.3), inset 0 -1px 1px oklch(1 0 0 / 0.3), 0 0 60px oklch(0.5 0.198 263 / 0.16)` | `inset 0 2px 6px oklch(0.05 0.05 263 / 0.62), inset 0 -1px 1px oklch(1 0 0 / 0.12), 0 0 60px oklch(0.66 0.18 263 / 0.22)` | `inset 0 2px 6px oklch(0.05 0.05 263 / 0.47), inset 0 -1px 1px oklch(1 0 0 / 0.16), 0 0 60px oklch(0.74 0.134 263 / 0.22)` | `inset 5px 5px 10px oklch(0.68 0.035 70 / 0.55), inset -5px -5px 10px oklch(0.975 0.012 75 / 0.9)` | A selected control. |

## Typography

| Family | Stack |
|---|---|
| `display` | "Cormorant Garamond", Georgia, serif |
| `body` | "Inter", system-ui, sans-serif |
| `mono` | "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `pri-display` | 50px / 1.05 | 500 | display | Hero headlines and the system name. One per view. |
| `pri-title-1` | 38px / 1.1 | 500 | display | Page titles. |
| `pri-title-2` | 28px / 1.1 | 500 | display | Section headings inside a page. |
| `pri-title-3` | 21px / 1.2 | 500 | display | Panel title bars, card titles, dialog titles. Never smaller than body. |
| `pri-body-lg` | 21px / 1.6 | 400 | body | Lead paragraphs under a display line. |
| `pri-body` | 16px / 1.6 | 400 | body | Running text, inputs, table cells. |
| `pri-label` | 16px / 1.3 | 500 | body | Buttons, field labels, tabs, segments, navigation. Sentence case, never tracked capitals. |
| `pri-small` | 12px / 1.45 | 400 | body | Hints, metadata, badges, tooltips. Still meets the text contrast target. |
| `pri-mono` | 14px / 1.45 | 400 | mono | Numerals and readouts: the hue readout, table figures. Tabular figures. |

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
| `radius-panel` | `26px` | Panels, dialogs and the Prism control panel body. |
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

Props for each component are in `Prism/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#prism).

## Design guide

The system's own guide, as shipped in its `README.md`.

### The idea

Thick bevelled glass in a graded room under two coloured lights: deep, wet and lit. This is the system the control panel comes from. Spend the boldness on that one idea; keep everything else disciplined.

### Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Prism.

- The ground carries the brand hue itself: a cool white by day (L 0.97, chroma 0.02) and a navy by night (L 0.175). At hue 263 the primary is royal: L 0.50, chroma about 0.2 by day, brighter (L 0.66) at night.
- Chroma slightly raised, about 1.1 of standard. The accent is analogous, +30°. Text is deep navy ink by day and near-white by night.
- Sections are tinted with the primary at 20% (`section-fill`); nested sections with the accent at 36% (`section-nested-fill`). At night and dusk the tints use the deep end of each colour so light text holds its contrast.
- Text contrast is measured on the glass composited over every stop of the room, under both lights and inside both section tints.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

### Environment

- A 135° four-stop gradient of the background ramp (`env-1` to `env-4`), the stops stepping 0, 12, 24 and 36° of hue under the Analogous model (wider steps under Split-comp and Complement).
- Two radial lights over it: the primary at 20% 0% (`env-5`) and the accent at 80% 100% (`env-6`), at alpha 0.19.

### Surfaces and material

- Panels are thick glass: backdrop blur 12px by day, 8px at night and 10px at dusk, with saturate 150%.
- A bevel stack on every pane: inset highlights along the top (0 2px 1px, then a softer 0 4px 8px), inset shade along the bottom (0 -2px 1px, 0 -4px 8px) and side shade (3px 0 8px each side), over a deep three-layer drop: 0 8px 24px, 0 24px 64px, 0 48px 120px (`panel-shadow`).
- A wet sheen on panels, sections and cards: a 125° white from 16% to 6% at 13%, clear by 33%, over a 180° white from 10% to 3% at 11%, clear by 28%.
- Cards and controls take the same bevel at badge scale (`card-shadow`). Controls add a brand glow: 0 0 60px of the primary at low alpha (`control-shadow`).
- Corners round; borders hairline.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `pri-m-panel`, `pri-m-card`, `pri-m-section`, `pri-m-titlebar`, `pri-m-control`, `pri-m-field` and `pri-m-overlay`; put the same classes on your own elements to make them of the same stuff.

### Typography

Cormorant Garamond (Georgia fallback) for display at weight 500, Inter for body, JetBrains Mono for code and numerals. Body leading 1.6, display 1.05. Scale ratio 1.333, body leading 1.6.

- Families: `display`: "Cormorant Garamond", Georgia, serif; `body`: "Inter", system-ui, sans-serif; `mono`: "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace.
- Hosted faces, loaded by `bundle.css` from Google Fonts: Cormorant Garamond (Google Fonts, 500, 600); Inter (Google Fonts, 400, 500, 600); JetBrains Mono (Google Fonts, 400, 500).
- Set text with the type classes: `pri-display` for hero lines, `pri-title-1` to `pri-title-3` for headings and title bars, `pri-body-lg` for leads, `pri-body` for running text, `pri-label` for controls, `pri-small` for hints and metadata, `pri-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

### Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` 12px, `radius-card` 18px, `radius-panel` 26px, `radius-pill` for badges and tracks.

### Modes

- Light: cool white glass in a cool white room.
- Dark: navy glass in a navy room, the primary brightened to L 0.66.
- Hybrid: this system's own dusk, light text on a mid-tone ground at L 0.40.
- Neo: a soft neomorphic sand mode: warm matte ground, dual-shadow extrusion, no glass, no sheen, no lights.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

### States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover lifts glass 1px and widens the glow; pressed sinks it with an inner shade; selected keeps the inner shade with `primary-strong` text.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

### The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System, Neo), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous is +30°, as in the family panel. Split-comp (+150°) and Complement (+180°) also widen the steps of the room gradient.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/prism`.

### Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Prism.engine.restore()</script>
```

Wrap the page in `pri-env` (the environment background), then use the components from `window.Prism`. Mount `Prism.PrismPanel` once. To drive the theme from your own code, call `Prism.engine.set({ hue: 145 })` or `Prism.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

### Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

### Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

### Do not

- Thin flat frosted panes with a single highlight line. That is a different system, and this is not a renaming of it.
- A flat single-colour background.
- Glass with no bevel or no depth of shadow.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

### Decisions where the brief left room

- The Prism panel's subtitle here is "Phase 2", and its Mode control adds Neo, as the brief specifies.
- Neo mode switches the material, not just the colours: blur and sheen go to zero through `--glass-blur`, `--glass-saturate` and `--sheen-strength`, which the engine sets per mode.
