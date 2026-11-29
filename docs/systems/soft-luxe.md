# Soft Luxe

> Quiet, warm, expensive paper with one metallic glint on each edge.

**[Download Soft Luxe.zip](https://github.com/princemanjee/Design-Systems/raw/main/Soft%20Luxe.zip)** (238 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#soft-luxe) · [All design systems](../README.md)

![Soft Luxe cover](../previews/soft-luxe.png)

A metallic rim catching light. Soft Luxe is quiet, warm, expensive paper with one glint on each edge. Spend the boldness on that one idea and keep everything else disciplined.

## At a glance

| | |
|---|---|
| Folder in the zip | `Soft Luxe/` |
| Themes | Light, Dark, Hybrid |
| Components | 22 |
| Runtime | Vanilla JS, global `window.SoftLuxe` |
| Colour tokens | 60 |
| Type families | `serif`, `sans`, `mono` |

## How to use it

1. Download [`Soft Luxe.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Soft%20Luxe.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>
```

3. The components are on `window.SoftLuxe`. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Use |
|---|---|---|---|---|
| `bg` | `oklch(0.94 0.026 80)` | `oklch(0.25 0.014 80)` | `oklch(0.44 0.024 80)` | Background role. The flat fallback for the ground: the centre of the vignette. Paint the real ground with env-centre and env-edge. |
| `env-centre` | `oklch(0.94 0.026 80)` | `oklch(0.25 0.014 80)` | `oklch(0.44 0.024 80)` | Environment. Centre of the radial vignette: warm ivory pulled to hue 80 whatever the brand hue is. |
| `env-edge` | `oklch(0.82 0.034 80)` | `oklch(0.13 0.012 80)` | `oklch(0.32 0.022 80)` | Environment. Rim of the vignette, at least 0.11 L below env-centre. |
| `surface-1` | `oklch(0.978 0.012 80)` | `oklch(0.27 0.012 80)` | `oklch(0.34 0.018 80)` | Surface step 1. Card and control faces in light; panel faces in dark and hybrid. Also the inside of every input well. |
| `surface-2` | `oklch(0.962 0.016 80)` | `oklch(0.3 0.013 80)` | `oklch(0.365 0.019 80)` | Surface step 2. Panel faces in light; card faces in dark and hybrid. |
| `surface-3` | `oklch(0.946 0.02 80)` | `oklch(0.33 0.014 80)` | `oklch(0.39 0.02 80)` | Surface step 3. Section faces in light, control faces in dark and hybrid, and the hover and pressed tint on rows, tabs and tracks. |
| `border` | `oklch(0.86 0.018 80)` | `oklch(0.37 0.018 80)` | `oklch(0.46 0.018 80)` | Hairline dividers inside a pane: table rows, list rows, the rule under a title. Decorative, never the only edge of a control. |
| `border-strong` | `oklch(0.604 0.02 80)` | `oklch(0.6 0.02 80)` | `oklch(0.66 0.02 80)` | Strong border. Clears 3:1 (AAA setting: 4.5:1) on every pane. Table header rule and the hover rim of inputs. |
| `rim` | `rgba(131, 115, 187, 0.5)` | `rgba(192, 177, 253, 0.5)` | `rgba(204, 192, 255, 0.5)` | The rim on panels and cards: accent tinted at alpha 0.5. A glint, not a stroke; the shadow carries the edge. |
| `rim-control` | `rgba(35, 25, 64, 0.5)` | `rgba(205, 196, 247, 0.5)` | `rgba(224, 218, 255, 0.5)` | The rim on controls. Accent tinted, and solved so the line that renders clears 3:1 on every pane (alpha rises above 0.5 only at the AAA setting). |
| `glint` | `rgba(253, 253, 255, 0.95)` | `rgba(245, 243, 255, 0.6)` | `rgba(248, 247, 255, 0.65)` | The bright catch of light at the top-left of every rim. |
| `glint-low` | `rgba(253, 253, 255, 0.4)` | `rgba(245, 243, 255, 0.22)` | `rgba(248, 247, 255, 0.25)` | The fainter catch of light at the bottom-right of every rim, and the halo round slider thumbs and status dots. |
| `text` | `oklch(0.25 0.022 263)` | `oklch(0.95 0.014 263)` | `oklch(0.975 0.0117 263)` | Primary text. Body copy and headings on every pane and directly on the ground. |
| `text-secondary` | `oklch(0.42 0.022 263)` | `oklch(0.84 0.014 263)` | `oklch(0.9 0.012 263)` | Secondary text on every pane and on the ground. |
| `text-muted` | `oklch(0.512 0.022 263)` | `oklch(0.73 0.014 263)` | `oklch(0.8 0.012 263)` | Muted text on panes only (surface-1 to surface-3 and the material fills). Not for text on the bare ground. |
| `primary-bright` | `oklch(0.558 0.126 263)` | `oklch(0.558 0.126 263)` | `oklch(0.558 0.126 263)` | Bright stop of the primary: hover on primary buttons and the first stop of a selected segment. Carries on-primary. |
| `primary` | `oklch(0.513 0.126 263)` | `oklch(0.513 0.126 263)` | `oklch(0.513 0.126 263)` | Primary fill: primary buttons, checked boxes, switches, slider fill. Carries on-primary. Damped to about 0.7 of standard chroma. |
| `primary-strong` | `oklch(0.453 0.126 263)` | `oklch(0.453 0.126 263)` | `oklch(0.453 0.126 263)` | Strong primary: pressed primary buttons and the deep stop of a selected segment. Carries on-primary-strong. |
| `primary-soft` | `oklch(0.925 0.034 263)` | `oklch(0.34 0.05 263)` | `oklch(0.44 0.055 263)` | Soft primary: selected rows, cards and nav links, ghost button hover. Carries on-primary-soft. |
| `primary-ink` | `oklch(0.48 0.126 263)` | `oklch(0.76 0.1071 263)` | `oklch(0.84 0.0791 263)` | Primary coloured text and marks on panes: links, ghost buttons, the selected tab, the focus-within rim of inputs. |
| `accent` | `oklch(0.566 0.1197 293)` | `oklch(0.566 0.1197 293)` | `oklch(0.566 0.1197 293)` | Accent fill, brand hue plus 30 degrees (analogous). Badges and small marks. Carries on-accent. |
| `accent-ink` | `oklch(0.48 0.1197 293)` | `oklch(0.76 0.1017 293)` | `oklch(0.84 0.0837 293)` | Accent coloured text on panes. |
| `success` | `oklch(0.544 0.11 153)` | `oklch(0.544 0.11 153)` | `oklch(0.544 0.11 153)` | Success fill near hue 145, leaning toward the brand hue. Always paired with a word. Carries on-success. |
| `success-ink` | `oklch(0.48 0.11 153)` | `oklch(0.76 0.0935 153)` | `oklch(0.84 0.077 153)` | Success coloured text on panes. |
| `warning` | `oklch(0.8 0.12 67)` | `oklch(0.8 0.12 67)` | `oklch(0.8 0.12 67)` | Warning fill near hue 75, leaning toward the brand hue. Always paired with a word. Carries on-warning (dark). |
| `warning-ink` | `oklch(0.48 0.1066 67)` | `oklch(0.76 0.1019 67)` | `oklch(0.84 0.0839 67)` | Warning coloured text on panes. |
| `danger` | `oklch(0.56 0.15 19)` | `oklch(0.56 0.15 19)` | `oklch(0.56 0.15 19)` | Danger fill near hue 27, leaning toward the brand hue. Danger buttons and badges. Carries on-danger. |
| `danger-ink` | `oklch(0.48 0.15 19)` | `oklch(0.76 0.1275 19)` | `oklch(0.84 0.0882 19)` | Danger coloured text on panes: field errors and the invalid rim. |
| `on-primary` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | Text on primary-bright, primary and primary-strong. |
| `on-primary-strong` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | Text on primary-strong. |
| `on-primary-soft` | `oklch(0.4 0.1134 263)` | `oklch(0.9 0.0483 263)` | `oklch(0.94 0.0285 263)` | Text on primary-soft. |
| `on-accent` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | Text on accent. |
| `on-success` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | Text on success. |
| `on-warning` | `oklch(0.22 0.04 67)` | `oklch(0.22 0.04 67)` | `oklch(0.22 0.04 67)` | Text on warning. |
| `on-danger` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | `oklch(0.99 0.008 80)` | Text on danger. |
| `focus` | `oklch(0.48 0.126 263)` | `oklch(0.8 0.1 263)` | `oklch(0.88 0.0584 263)` | Focus ring: solid 2px, 3px off the control. Clears 3:1 on every pane and on the ground. |
| `scrim` | `rgba(18, 12, 4, 0.5)` | `rgba(18, 12, 4, 0.5)` | `rgba(18, 12, 4, 0.5)` | The veil behind a dialog. |
| `panel-fill` | `oklch(0.962 0.016 80)` | `oklch(0.27 0.012 80)` | `oklch(0.34 0.018 80)` | Panel material, fill: top of the pane. |
| `panel-fill-low` | `oklch(0.942 0.016 80)` | `oklch(0.25 0.012 80)` | `oklch(0.32 0.018 80)` | Panel material, fill: bottom of the pane, 0.02 L below the top. |
| `panel-edge` | `rgba(131, 115, 187, 0.5)` | `rgba(192, 177, 253, 0.5)` | `rgba(204, 192, 255, 0.5)` | Panel material, edge: the rim, 1.5px. |
| `panel-highlight` | `rgba(253, 253, 255, 0.95)` | `rgba(245, 243, 255, 0.6)` | `rgba(248, 247, 255, 0.65)` | Panel material, highlight: the glint on the rim. |
| `section-fill` | `oklch(0.946 0.02 80)` | `oklch(0.27 0.012 80)` | `oklch(0.34 0.018 80)` | Section material, fill: top of the pane. |
| `section-fill-low` | `oklch(0.926 0.02 80)` | `oklch(0.25 0.012 80)` | `oklch(0.32 0.018 80)` | Section material, fill: bottom of the pane. |
| `section-edge` | `rgba(131, 115, 187, 0.5)` | `rgba(192, 177, 253, 0.5)` | `rgba(204, 192, 255, 0.5)` | Section material, edge: the rim, 1px. |
| `section-highlight` | `rgba(253, 253, 255, 0.4)` | `rgba(245, 243, 255, 0.22)` | `rgba(248, 247, 255, 0.25)` | Section material, highlight: a fainter glint, since a section sits inside a panel. |
| `card-fill` | `oklch(0.978 0.012 80)` | `oklch(0.3 0.013 80)` | `oklch(0.365 0.019 80)` | Card material, fill: top of the pane. |
| `card-fill-low` | `oklch(0.958 0.012 80)` | `oklch(0.28 0.013 80)` | `oklch(0.345 0.019 80)` | Card material, fill: bottom of the pane. |
| `card-edge` | `rgba(131, 115, 187, 0.5)` | `rgba(192, 177, 253, 0.5)` | `rgba(204, 192, 255, 0.5)` | Card material, edge: the rim, 1px (thinner than a panel). |
| `card-highlight` | `rgba(253, 253, 255, 0.95)` | `rgba(245, 243, 255, 0.6)` | `rgba(248, 247, 255, 0.65)` | Card material, highlight: the glint on the rim. |
| `control-fill` | `oklch(0.978 0.012 80)` | `oklch(0.33 0.014 80)` | `oklch(0.39 0.02 80)` | Control material, fill: top of a pill. |
| `control-fill-low` | `oklch(0.958 0.012 80)` | `oklch(0.31 0.014 80)` | `oklch(0.37 0.02 80)` | Control material, fill: bottom of a pill. |
| `control-edge` | `rgba(35, 25, 64, 0.5)` | `rgba(205, 196, 247, 0.5)` | `rgba(224, 218, 255, 0.5)` | Control material, edge: the solved rim. |
| `control-highlight` | `rgba(253, 253, 255, 0.95)` | `rgba(245, 243, 255, 0.6)` | `rgba(248, 247, 255, 0.65)` | Control material, highlight: the glint on the rim. |
| `titlebar-fill` | `oklch(0.948 0.02 80)` | `oklch(0.3 0.016 80)` | `oklch(0.368 0.022 80)` | Title bar material, fill: top of the bar. |
| `titlebar-fill-low` | `oklch(0.928 0.02 80)` | `oklch(0.28 0.016 80)` | `oklch(0.348 0.022 80)` | Title bar material, fill: bottom of the bar. |
| `titlebar-edge` | `oklch(0.86 0.018 80)` | `oklch(0.37 0.018 80)` | `oklch(0.46 0.018 80)` | Title bar material, edge: the hairline under the bar. |
| `titlebar-highlight` | `rgba(253, 253, 255, 0.4)` | `rgba(245, 243, 255, 0.22)` | `rgba(248, 247, 255, 0.25)` | Title bar material, highlight: the light line along the top of the bar. |
| `well-fill` | `oklch(0.978 0.012 80)` | `oklch(0.27 0.012 80)` | `oklch(0.34 0.018 80)` | The inside of inputs, textareas, selects, unchecked boxes and radios. |
| `tooltip-fill` | `oklch(0.25 0.022 263)` | `oklch(0.95 0.014 263)` | `oklch(0.975 0.0117 263)` | Tooltip pane: the text colour, inverted. |
| `tooltip-text` | `oklch(0.978 0.012 80)` | `oklch(0.27 0.012 80)` | `oklch(0.34 0.018 80)` | Text on tooltip-fill. |

## Typography

| Family | Stack |
|---|---|
| `serif` | Georgia, "Times New Roman", serif |
| `sans` | "Segoe UI", "Helvetica Neue", Arial, sans-serif |
| `mono` | ui-monospace, "Cascadia Mono", Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `display` | 48.83px / 1.1 | 600 |  | One per page: the hero line. |
| `heading-1` | 39.06px / 1.15 | 600 |  | Page titles. |
| `heading-2` | 31.25px / 1.2 | 600 |  | Section titles on the ground. |
| `heading-3` | 25px / 1.25 | 600 |  | Card titles and the Prism title. |
| `title` | 20px / 1.3 | 600 |  | Title bars, section headings, the brand in the navigation bar. Never smaller than body. |
| `body-large` | 20px / 1.6 | 400 |  | Lead paragraphs. |
| `body` | 16px / 1.6 | 400 |  | Body copy, table cells, inputs. |
| `label` | 16px / 1.6 | 600 |  | Field labels, buttons, tabs, table headers. |
| `small` | 12.8px / 1.6 | 400 |  | Hints, captions, badges, the labels in the Prism panel. |
| `readout` | 13px / 1.6 | 400 |  | Numeric readouts with tabular figures: the Prism hue value. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Gap between nav links; hairline nudges. |
| `space-2` | `8px` | Label to control; caption to specimen. |
| `space-3` | `12px` | Row padding; gap between dialog buttons. |
| `space-4` | `16px` | Row and toast padding; gap inside a title bar. |
| `space-5` | `24px` | Card padding (vertical); button padding (horizontal); gap between fields. |
| `space-6` | `32px` | Panel and card padding (horizontal); gap between cards. |
| `space-7` | `48px` | Gap between page sections. |
| `space-8` | `64px` | Page margins on wide screens. |
| `space-9` | `96px` | Space above a hero. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-sm` | `10px` | Checkboxes, list rows, table row ends, tooltips. |
| `radius-card` | `16px` | Cards, sections, textareas, toasts. |
| `radius-panel` | `22px` | Panels, dialogs, the Prism panel body. |
| `radius-pill` | `999px` | Every control: buttons, inputs, selects, segment tracks, tabs, badges, the navigation bar. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Badge** | Status | One or two words of status in a small pill with the rim. |
| **Button** | Actions | A pill with the rim. |
| **Card** | Surfaces | An opaque pane with radius-card corners, the 1px rim, and shadow-card. |
| **Checkbox** | Forms | A 24px rounded square with the rim; checked, it fills with primary and takes a cream tick. |
| **Dialog** | Overlays | A panel with a title bar, centred on the scrim. |
| **ListRow** | Data | A row inside a card: a main line, an optional muted second line, and a right-hand value. |
| **NavigationBar** | Navigation | A pill bar on the panel material. |
| **Panel** | Surfaces | The largest pane: radius-panel corners, a 1.5px rim, and shadow-panel. |
| **Prism** | Theme | The live theme control shared by the whole family. |
| **Radio** | Forms | A 24px disc with the rim; selected, it fills with primary and takes a cream dot. |
| **Section** | Surfaces | A quiet grouping inside a panel: a pane on section-fill with the 1px rim, a fainter glint, and no shadow of its own. |
| **SegmentedControl** | Navigation | A pill track holding two to four choices. |
| **Select** | Forms | A native select inside the pill well, with a drawn chevron. |
| **Showcase** | Pages | The whole system on one page: a composed screen (navigation bar, hero panel, three cards, a form and a table), then the tokens, then every component in every s… |
| **Slider** | Forms | A native range input: an 8px pill track that fills with primary up to the value, and a cream thumb with the rim and a soft halo. |
| **Switch** | Forms | A pill track with a cream thumb. |
| **Table** | Data | A plain table inside a card. |
| **Tabs** | Navigation | Pill tabs over a hairline. |
| **TextInput** | Forms | A pill well with the rim. |
| **Textarea** | Forms | The text input's taller sibling: same well and rim, with radius-card corners instead of a pill. |
| **Toast** | Overlays | A card pane on shadow-panel that reports what just happened. |
| **Tooltip** | Overlays | A small inverted pane (tooltip-fill with tooltip-text) with radius-sm corners and the rim. |

Props for each component are in `Soft Luxe/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#soft-luxe).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Content fundamentals

- Write in sentence case everywhere: titles, buttons, labels, table headers. Never track or capitalise a label.
- Keep the voice unhurried and plain. "Six orders are on the bench this week." No exclamation marks, no urgency, no emoji.
- Buttons start with a verb and name the action: "Save order", "Cancel order". Never "Yes", "No" or "Submit".
- Never put an arrow or a chevron on a button. The only chevron in the system is the one inside a select.
- Error text says how to fix the problem: "Enter a full email address."
- Status is always a word as well as a colour: "Paid", "Overdue", "Awaiting proof".

### Colour

- Every colour is OKLCH and is generated from one brand hue (default 263). Never hand-pick a hex value; change the hue and regenerate.
- The ground is warm ivory, `env-centre` (L 0.94, chroma 0.026, hue 80), whatever the brand hue is. It is well off white on purpose. Do not use white as a page background.
- Chroma is damped to about 0.7 of standard. `primary` is a muted fill; never raise its chroma to make a button louder.
- `accent` is the brand hue plus 30 degrees. It tints the rim and fills the occasional badge. Do not use it for large areas.
- `success`, `warning` and `danger` sit near hues 145, 75 and 27 and lean slightly toward the brand hue.
- Put text on a fill only with that fill's own token: `on-primary` on `primary-bright`, `primary` and `primary-strong`; `on-primary-soft` on `primary-soft`; `on-accent`, `on-success`, `on-warning`, `on-danger` on theirs. `on-warning` is dark; the others are cream.
- Set body copy in `text` or `text-secondary`. Both hold 4.5:1 on every pane and on the ground. Use `text-muted` on panes only, never on the bare ground.
- For coloured text on a pane use the ink tokens: `primary-ink`, `accent-ink`, `success-ink`, `warning-ink`, `danger-ink`. Never set the fill tokens as text.
- At the AAA setting the same roles are regenerated to 7:1 for body text and 4.5:1 for large text and edges.

### Environment

- Paint the page with a radial vignette from `env-centre` to `env-edge`, darker toward the rim. The two are at least 0.11 L apart in every mode.
- No grid, no texture, no pattern on the ground.
- Leave ground visible between panes: `space-6` or more.

### Surfaces

- Panels, cards and controls are opaque panes. Each runs 0.02 L darker from top to bottom: `panel-fill` to `panel-fill-low`, `card-fill` to `card-fill-low`, `control-fill` to `control-fill-low`. That is the only gradient in the system; do not add decorative ones.
- The edge is a thin accent-tinted rim at alpha 0.5: `rim` on panels (1.5px) and cards (1px), `rim-control` on controls. It is a glint, not a stroke. Never thicken it and never replace it with a solid dark border.
- Each rim catches light twice: `glint` at the top left, `glint-low` at the bottom right.
- The deep soft shadow carries the edge: `shadow-panel` on panels, `shadow-card` on cards, `shadow-control` on controls. Blurs are 24px and 56px at low alpha. Never use a hard or short shadow.
- Pressed controls and the insides of wells and tracks take `shadow-pressed`.
- Corners are round: `radius-panel` for panels and dialogs, `radius-card` for cards, sections and textareas, `radius-sm` for checkboxes and rows, `radius-pill` for every control.
- A title bar is a slightly deeper strip, `titlebar-fill` to `titlebar-fill-low`, with a `titlebar-highlight` line along the top, a `titlebar-edge` hairline beneath and `shadow-titlebar` under it. Its title is never smaller than the body copy.
- Every pane has an edge the eye can trace all the way round, corners included: the rim plus the shadow. Do not clip a pane's shadow with `overflow: hidden` on its parent.

### Typography

- Display and titles are a bookish serif at weight 600: `font-serif` (Georgia, Times New Roman). Use the `display`, `heading-1`, `heading-2`, `heading-3` and `title` styles.
- Body is a quiet sans: `font-sans` (Segoe UI, Helvetica Neue). Use `body-large`, `body`, `label` and `small`.
- The scale ratio is 1.25. Body leading is 1.6. Tracking is 0.005em on everything.
- Numeric readouts use `font-mono` with tabular figures (the `readout` style).
- The fonts are system faces, so the system ships no font files.

### Spacing and layout

- Spacing is airy. Card and panel padding is `space-5` by `space-6`; fields sit `space-5` apart; page sections sit `space-7` apart.
- A label sits above its control with `space-2` between. Never put a label inside the control or to its left.
- Do not build tight, dense layouts. If a screen feels crowded, remove something.

### Mode

- Three modes are designed: light, dark and hybrid. Hybrid is dusk: light text on a mid-tone ground at about L 0.40.
- The default is System, which follows the operating system between light and dark. System never resolves to hybrid.
- Do not invert light to make dark. Use the tokens; each mode has its own values.

### States

- Hover lifts a control 1px and deepens its shadow. Pressed drops it 1px into `shadow-pressed`.
- Focus is always visible: a solid 2px `focus` ring, 3px off the control. It holds 3:1 on every pane and on the ground. Never remove it.
- Disabled goes flat: `surface-3`, no glint, no shadow.
- Selected sits on `primary-soft` with `on-primary-soft`, except the selected segment, which is a three-stop gradient of `primary-bright`, `primary` and `primary-strong` carrying `on-primary`.
- Under `prefers-reduced-motion` every transition is off.

### Iconography

- The system ships no icon set and no logo. Set a product name in plain `font-serif` type.
- The only drawn marks are the Prism glyph (an outlined triangle with two short lines), the select chevron, the checkbox tick and the status dot. Do not add emoji or decorative icons.

### Using the files

- Load `tokens.css`, then `components/bundle.css`, then `components/bundle.js`. The bundle is a classic script with no dependencies; it sets `window.SoftLuxe`.
- Components are plain HTML with `sl-` classes. Each component's README gives the markup.
- Call `SoftLuxe.Prism.restore()` in the document head and `SoftLuxe.Prism.mount()` when the body exists. Every page of a Soft Luxe product carries the Prism control panel.
- `SoftLuxe.init()` wires tabs, segmented controls marked `data-auto`, and slider fills. It runs once on load; call it again for markup added later.
- `SoftLuxe.palette.generate({ mode, mix, hue, contrast, chroma, palette })` returns every colour and shadow for any setting.

### Do not

- Heavy strokes or hard shadows.
- Saturated fills.
- Tight, dense layouts.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler.
