# Organic

> Soft blobs, uneven rounding and paper fibre: shapes that look grown or cut by hand.

**[Download Organic.zip](https://github.com/princemanjee/Design-Systems/raw/main/Organic.zip)** (253 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#organic) · [All design systems](../README.md)

![Organic cover](../previews/organic.png)

Soft blobs, uneven rounding and paper fibre. Organic is made of shapes that look grown or cut by hand, never ruled. Spend the boldness on that one idea and keep everything else disciplined.

## At a glance

| | |
|---|---|
| Folder in the zip | `Organic/` |
| Themes | Light, Dark, Hybrid |
| Components | 22 |
| Runtime | Vanilla JS, global `window.Organic` |
| Colour tokens | 58 |
| Type families | `serif`, `mono` |

## How to use it

1. Download [`Organic.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Organic.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>
```

3. The components are on `window.Organic`. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Use |
|---|---|---|---|---|
| `bg` | `oklch(0.94 0.05 120.2)` | `oklch(0.22 0.022 120.2)` | `oklch(0.42 0.035 120.2)` | Background role. The flat fallback for the ground. Paint the real ground with env-ground, the three blobs and the grain. |
| `env-ground` | `oklch(0.94 0.05 120.2)` | `oklch(0.22 0.022 120.2)` | `oklch(0.42 0.035 120.2)` | Environment. Parchment: L 0.94, chroma 0.05, pulled 85% of the way from the brand hue to hue 95. Never lavender, never a cool grey. |
| `env-blob-1` | `rgba(205, 223, 255, 0.9)` | `rgba(30, 43, 68, 0.9)` | `rgba(50, 64, 90, 0.9)` | Environment. The largest soft blob, in the soft primary at alpha 0.9, top left. |
| `env-blob-2` | `rgba(242, 201, 246, 0.5)` | `rgba(63, 37, 66, 0.5)` | `rgba(85, 58, 88, 0.5)` | Environment. The accent blob at alpha 0.5, right. |
| `env-blob-3` | `rgba(208, 224, 255, 0.6)` | `rgba(25, 38, 63, 0.6)` | `rgba(47, 61, 88, 0.6)` | Environment. A second soft primary blob at alpha 0.6, rising from the bottom. |
| `surface-1` | `oklch(0.975 0.02 120.2)` | `oklch(0.255 0.02 120.2)` | `oklch(0.33 0.026 120.2)` | Surface step 1. Card and control faces in light; panel faces in dark and hybrid. Also the inside of every input well. |
| `surface-2` | `oklch(0.96 0.026 120.2)` | `oklch(0.285 0.022 120.2)` | `oklch(0.355 0.027 120.2)` | Surface step 2. Panel faces in light; card faces in dark and hybrid. |
| `surface-3` | `oklch(0.943 0.032 120.2)` | `oklch(0.315 0.024 120.2)` | `oklch(0.38 0.028 120.2)` | Surface step 3. Section faces in light, control faces in dark and hybrid, and the hover and pressed tint on rows, tabs and tracks. |
| `border` | `oklch(0.8 0.05 160.1)` | `oklch(0.4 0.04 160.1)` | `oklch(0.47 0.04 160.1)` | The lighter wavy divider: between list rows and table rows. Decorative, never the only edge of a control. |
| `border-strong` | `oklch(0.604 0.05 160.1)` | `oklch(0.596 0.05 160.1)` | `oklch(0.66 0.05 160.1)` | Strong border. Clears 3:1 (AAA setting: 4.5:1) on every pane. The wavy divider under title bars, section headings, tabs and table headers, and the hover rim of inputs. |
| `leaf` | `oklch(0.55 0.1 160.1)` | `oklch(0.72 0.1 160.1)` | `oklch(0.78 0.09 160.1)` | The companion leaf tone, pulled 85% of the way from the brand hue to hue 142. The source of the rims, shadows, text and fibre. Use it directly only for small marks. |
| `rim` | `oklch(0.7 0.07 160.1)` | `oklch(0.44 0.06 160.1)` | `oklch(0.52 0.06 160.1)` | The 1px leaf-tinted rim on panels, cards and sections. |
| `rim-control` | `oklch(0.6 0.07 160.1)` | `oklch(0.62 0.07 160.1)` | `oklch(0.7 0.07 160.1)` | The 1px leaf rim on controls, solved to clear 3:1 on every pane. |
| `grain-ink` | `oklch(0.34 0.05 160.1)` | `oklch(0.86 0.04 160.1)` | `oklch(0.9 0.03 160.1)` | The colour of the paper fibre, on the ground (alpha 0.5) and on panes (fainter). |
| `glow` | `rgba(252, 255, 245, 0.6)` | `rgba(90, 141, 114, 0.14)` | `rgba(132, 177, 152, 0.14)` | The inner glow that stands in for a specular line on every pane and control. |
| `text` | `oklch(0.26 0.035 160.1)` | `oklch(0.95 0.02 160.1)` | `oklch(0.975 0.014 160.1)` | Primary text. Body copy and titles on every pane, on the ground and over the blobs. |
| `text-secondary` | `oklch(0.42 0.035 160.1)` | `oklch(0.85 0.02 160.1)` | `oklch(0.9 0.014 160.1)` | Secondary text on every pane, on the ground and over the blobs. |
| `text-muted` | `oklch(0.51 0.035 160.1)` | `oklch(0.74 0.02 160.1)` | `oklch(0.8 0.014 160.1)` | Muted text on panes only. Not for text on the bare ground. |
| `primary-bright` | `oklch(0.558 0.1242 263)` | `oklch(0.558 0.1242 263)` | `oklch(0.558 0.1242 263)` | Bright stop of the primary: hover on primary buttons and the first stop of a selected segment. Carries on-primary. |
| `primary` | `oklch(0.513 0.1242 263)` | `oklch(0.513 0.1242 263)` | `oklch(0.513 0.1242 263)` | Primary fill: primary buttons, checked boxes, switches, slider fill. Carries on-primary. Muted to about 0.69 of standard chroma. |
| `primary-strong` | `oklch(0.453 0.1242 263)` | `oklch(0.453 0.1242 263)` | `oklch(0.453 0.1242 263)` | Strong primary: pressed primary buttons and the deep stop of a selected segment. Carries on-primary-strong. |
| `primary-soft` | `oklch(0.915 0.0399 263)` | `oklch(0.34 0.0549 263)` | `oklch(0.44 0.0599 263)` | Soft primary: selected rows, cards and nav links, ghost button hover. Carries on-primary-soft. |
| `primary-ink` | `oklch(0.48 0.1242 263)` | `oklch(0.78 0.0993 263)` | `oklch(0.85 0.0738 263)` | Primary coloured text and marks on panes: links, ghost buttons, the selected tab, the focus-within rim of inputs. |
| `accent` | `oklch(0.57 0.1179 323)` | `oklch(0.57 0.1179 323)` | `oklch(0.57 0.1179 323)` | Accent fill, the brand hue plus 60 degrees. Badges and small marks. Carries on-accent. |
| `accent-ink` | `oklch(0.48 0.1179 323)` | `oklch(0.78 0.0943 323)` | `oklch(0.85 0.0766 323)` | Accent coloured text on panes. |
| `success` | `oklch(0.544 0.11 153)` | `oklch(0.544 0.11 153)` | `oklch(0.544 0.11 153)` | Success fill near hue 145, leaning toward the brand hue. Always paired with a word. Carries on-success. |
| `success-ink` | `oklch(0.48 0.11 153)` | `oklch(0.78 0.088 153)` | `oklch(0.85 0.0715 153)` | Success coloured text on panes. |
| `warning` | `oklch(0.8 0.12 67)` | `oklch(0.8 0.12 67)` | `oklch(0.8 0.12 67)` | Warning fill near hue 75, leaning toward the brand hue. Always paired with a word. Carries on-warning (dark). |
| `warning-ink` | `oklch(0.48 0.1066 67)` | `oklch(0.78 0.096 67)` | `oklch(0.85 0.078 67)` | Warning coloured text on panes. |
| `danger` | `oklch(0.56 0.15 19)` | `oklch(0.56 0.15 19)` | `oklch(0.56 0.15 19)` | Danger fill near hue 27, leaning toward the brand hue. Danger buttons and badges. Carries on-danger. |
| `danger-ink` | `oklch(0.48 0.15 19)` | `oklch(0.78 0.12 19)` | `oklch(0.85 0.0818 19)` | Danger coloured text on panes: field errors and the invalid rim. |
| `on-primary` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | Text on primary-bright, primary and primary-strong. |
| `on-primary-strong` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | Text on primary-strong. |
| `on-primary-soft` | `oklch(0.4 0.1117 263)` | `oklch(0.9 0.0483 263)` | `oklch(0.94 0.0285 263)` | Text on primary-soft. |
| `on-accent` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | Text on accent. |
| `on-success` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | Text on success. |
| `on-warning` | `oklch(0.22 0.04 67)` | `oklch(0.22 0.04 67)` | `oklch(0.22 0.04 67)` | Text on warning. |
| `on-danger` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | `oklch(0.99 0.01 120.2)` | Text on danger. |
| `focus` | `oklch(0.48 0.1242 263)` | `oklch(0.8 0.1 263)` | `oklch(0.88 0.0584 263)` | Focus ring: solid 2px, 3px off the control. Clears 3:1 on every pane, on the ground and over the blobs. |
| `scrim` | `rgba(5, 22, 13, 0.5)` | `rgba(5, 22, 13, 0.5)` | `rgba(5, 22, 13, 0.5)` | The veil behind a dialog. |
| `panel-fill` | `oklch(0.96 0.026 120.2)` | `oklch(0.255 0.02 120.2)` | `oklch(0.33 0.026 120.2)` | Panel material, fill. |
| `panel-edge` | `oklch(0.7 0.07 160.1)` | `oklch(0.44 0.06 160.1)` | `oklch(0.52 0.06 160.1)` | Panel material, edge: the 1px leaf rim. |
| `panel-highlight` | `rgba(252, 255, 245, 0.6)` | `rgba(90, 141, 114, 0.14)` | `rgba(132, 177, 152, 0.14)` | Panel material, highlight: the inner glow. |
| `section-fill` | `oklch(0.943 0.032 120.2)` | `oklch(0.255 0.02 120.2)` | `oklch(0.33 0.026 120.2)` | Section material, fill. |
| `section-edge` | `oklch(0.7 0.07 160.1)` | `oklch(0.44 0.06 160.1)` | `oklch(0.52 0.06 160.1)` | Section material, edge: the 1px leaf rim. |
| `section-highlight` | `rgba(252, 255, 245, 0.6)` | `rgba(90, 141, 114, 0.14)` | `rgba(132, 177, 152, 0.14)` | Section material, highlight: the inner glow. |
| `card-fill` | `oklch(0.975 0.02 120.2)` | `oklch(0.285 0.022 120.2)` | `oklch(0.355 0.027 120.2)` | Card material, fill. |
| `card-edge` | `oklch(0.7 0.07 160.1)` | `oklch(0.44 0.06 160.1)` | `oklch(0.52 0.06 160.1)` | Card material, edge: the 1px leaf rim. |
| `card-highlight` | `rgba(252, 255, 245, 0.6)` | `rgba(90, 141, 114, 0.14)` | `rgba(132, 177, 152, 0.14)` | Card material, highlight: the inner glow. |
| `control-fill` | `oklch(0.975 0.02 120.2)` | `oklch(0.315 0.024 120.2)` | `oklch(0.38 0.028 120.2)` | Control material, fill. |
| `control-edge` | `oklch(0.6 0.07 160.1)` | `oklch(0.62 0.07 160.1)` | `oklch(0.7 0.07 160.1)` | Control material, edge: the solved leaf rim. |
| `control-highlight` | `rgba(252, 255, 245, 0.6)` | `rgba(90, 141, 114, 0.14)` | `rgba(132, 177, 152, 0.14)` | Control material, highlight: the inner glow. |
| `titlebar-fill` | `oklch(0.944 0.032 120.2)` | `oklch(0.285 0.026 120.2)` | `oklch(0.358 0.032 120.2)` | Title bar material, fill: a slightly deeper strip of the panel. |
| `titlebar-edge` | `oklch(0.604 0.05 160.1)` | `oklch(0.596 0.05 160.1)` | `oklch(0.66 0.05 160.1)` | Title bar material, edge: the wavy divider under the bar. |
| `titlebar-highlight` | `rgba(252, 255, 245, 0.6)` | `rgba(90, 141, 114, 0.14)` | `rgba(132, 177, 152, 0.14)` | Title bar material, highlight: the inner glow. |
| `well-fill` | `oklch(0.975 0.02 120.2)` | `oklch(0.255 0.02 120.2)` | `oklch(0.33 0.026 120.2)` | The inside of inputs, textareas, selects, unchecked boxes and radios. |
| `tooltip-fill` | `oklch(0.26 0.035 160.1)` | `oklch(0.95 0.02 160.1)` | `oklch(0.975 0.014 160.1)` | Tooltip pane: the text colour, inverted. |
| `tooltip-text` | `oklch(0.975 0.02 120.2)` | `oklch(0.255 0.02 120.2)` | `oklch(0.33 0.026 120.2)` | Text on tooltip-fill. |

## Typography

| Family | Stack |
|---|---|
| `serif` | "Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif |
| `mono` | ui-monospace, "Cascadia Mono", Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `display` | 48.83px / 1.1 | 400 |  | One per page: the hero line. Italic, so it reads as written. |
| `heading-1` | 39.06px / 1.15 | 400 |  | Page titles. Italic. |
| `heading-2` | 31.25px / 1.2 | 400 |  | Section titles on the ground. Italic. |
| `heading-3` | 25px / 1.25 | 400 |  | Card titles and the Prism title. Italic. |
| `title` | 20px / 1.3 | 400 |  | Title bars, section headings, the brand in the navigation bar. Italic, and never smaller than body. |
| `body-large` | 20px / 1.6 | 400 |  | Lead paragraphs. |
| `body` | 16px / 1.6 | 400 |  | Body copy, table cells, inputs. |
| `label` | 16px / 1.6 | 700 |  | Field labels, buttons, tabs, table headers. Upright bold. |
| `small` | 12.8px / 1.6 | 400 |  | Hints, captions, badges, the labels in the Prism panel. |
| `readout` | 13px / 1.6 | 400 |  | Numeric readouts with tabular figures: the Prism hue value. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Gap between nav links; small nudges. |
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
| `radius-pill` | `999px` | Only the truly round things: radios, switches, slider tracks and thumbs, icon buttons, the Prism trigger and chips. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Badge** | Status | One or two words of status in a small pill with the leaf rim. |
| **Button** | Actions | A pebble with the 1px leaf rim and the inner glow: one of the four uneven shape-control shapes, so a row of buttons never repeats a shape. |
| **Card** | Surfaces | An opaque pane on card-fill with the uneven shape-card corners, the 1px leaf rim, shadow-card with glow-card, and a faint fibre. |
| **Checkbox** | Forms | A 24px box with uneven shape-small corners and the leaf rim; checked, it fills with primary and takes a tick in on-primary. |
| **Dialog** | Overlays | A panel with a title bar, centred on the scrim. |
| **ListRow** | Data | A row inside a card: a main line, an optional muted second line, and a right-hand value. |
| **NavigationBar** | Navigation | A pill bar on the panel material. |
| **Panel** | Surfaces | The largest pane: uneven corners from shape-panel, shape-panel-2 or shape-panel-3 in turn, the 1px leaf rim, shadow-panel with glow-panel, and a faint fibre. |
| **Prism** | Theme | The live theme control shared by the whole family. |
| **Radio** | Forms | A 24px disc with the leaf rim; selected, it fills with primary and takes a dot in on-primary. |
| **Section** | Surfaces | A quiet grouping inside a panel: a pane on section-fill with the 1px leaf rim and no shadow of its own. |
| **SegmentedControl** | Navigation | A pill track holding two to four choices. |
| **Select** | Forms | A native select inside the pill well, with a drawn chevron. |
| **Showcase** | Pages | The whole system on one page: a composed screen (navigation bar, hero panel, three cards, a form and a table), then the tokens, then every component in every s… |
| **Slider** | Forms | A native range input: an 8px pill track that fills with primary up to the value, and a round thumb in on-primary with the leaf rim. |
| **Switch** | Forms | A pill track with a thumb in on-primary. |
| **Table** | Data | A plain table inside a card. |
| **Tabs** | Navigation | Pill tabs over a wavy divider. |
| **TextInput** | Forms | A pebble-shaped well with the leaf rim. |
| **Textarea** | Forms | The text input's taller sibling: same well and rim, with the uneven shape-card corners instead of a pill. |
| **Toast** | Overlays | A card pane on shadow-panel that reports what just happened. |
| **Tooltip** | Overlays | A small inverted pane (tooltip-fill with tooltip-text) with the uneven shape-small corners and the leaf rim. |

Props for each component are in `Organic/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#organic).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Content fundamentals

- Write in sentence case everywhere: titles, buttons, labels, table headers. Never track or capitalise a label.
- Keep the voice plain and unhurried, like a note left on a potting bench. "Six orders are on the potting bench this week." No exclamation marks, no urgency, no emoji.
- Buttons start with a verb and name the action: "Save order", "Cancel order". Never "Yes", "No" or "Submit".
- Never put an arrow or a chevron on a button. The only chevron in the system is the one inside a select.
- Error text says how to fix the problem: "Enter a full email address."
- Status is always a word as well as a colour: "Paid", "Overdue", "Frost check".

### Colour

- Every colour is OKLCH and is generated from one brand hue (default 263). Never hand-pick a hex value; change the hue and regenerate.
- The ground is parchment, `env-ground`: L 0.94, chroma 0.05, pulled 85% of the way from the brand hue to hue 95. It is never lavender and never a cool grey, whatever the brand hue is. Do not use white or grey as a page background.
- `leaf` is the companion tone, pulled 85% of the way to hue 142. It tints the rims (`rim`, `rim-control`), the shadows, the fibre (`grain-ink`), the wavy dividers (`border`, `border-strong`) and the text. Use `leaf` itself only for small marks.
- Chroma is muted to about 0.69 of standard. `primary` is a quiet fill; never raise its chroma to make a button louder.
- `accent` is the brand hue plus 60 degrees. It fills one blob of the ground and the occasional badge. Do not use it for large flat areas.
- `success`, `warning` and `danger` sit near hues 145, 75 and 27 and lean slightly toward the brand hue.
- Put text on a fill only with that fill's own token: `on-primary` on `primary-bright`, `primary` and `primary-strong`; `on-primary-soft` on `primary-soft`; `on-accent`, `on-success`, `on-warning`, `on-danger` on theirs. `on-warning` is dark; the others are pale.
- Set body copy in `text` or `text-secondary`. Both hold 4.5:1 on every pane, on the ground and over the blobs. Use `text-muted` on panes only.
- For coloured text on a pane use the ink tokens: `primary-ink`, `accent-ink`, `success-ink`, `warning-ink`, `danger-ink`. Never set the fill tokens as text.
- At the AAA setting the same roles are regenerated to 7:1 for body text and 4.5:1 for large text and edges.

### Environment

- Paint the page with `env-ground`, then two or three very large soft blobs: `env-blob-1` and `env-blob-3` in the soft primary, `env-blob-2` in the accent. Each is a radial gradient that fades to nothing by its own falloff.
- Never put a blur filter on the ground or the blobs. It would blur the paper fibre away with it.
- Lay fibrous paper grain over the ground at alpha 0.5, in `grain-ink`. Panes carry a lighter fibre of their own.
- Generate the texture in place: an inline SVG `feTurbulence`, used as a mask. Never fetch a texture image.
- Leave ground visible between panes: `space-6` or more.

### Surfaces

- Panels, cards and sections are opaque panes with a faint fibre stretched along one axis. Never leave a pane flat and untextured.
- Corners are uneven, and they vary the way leaves vary. Every shape token is a full border-radius with eight different radii.
- Panels cycle through `shape-panel`, `shape-panel-2` and `shape-panel-3`. Cards, toasts, textareas and sections cycle through `shape-card` to `shape-card-4`. Checkboxes, rows and tooltips cycle through `shape-small` to `shape-small-3`.
- Controls are pebbles, not perfect pills: buttons, inputs, selects, tabs, segments, badges and nav links cycle through `shape-control` to `shape-control-4`.
- Neighbours never share a shape. The stylesheet does the cycling by position, so place components side by side and they differ on their own. If you set a shape by hand, pick a different variant from the pane beside it.
- Only truly round things take `radius-pill`: radios, switches, slider tracks and thumbs, icon buttons, the Prism trigger and its chips.
- Never draw a perfect rectangle, never give a pane four identical corners, and never repeat one shape down a whole row.
- The edge is a 1px leaf-tinted rim (`rim`, or `rim-control` on controls) over a diffuse leaf-green shadow: `shadow-panel` is 0 12px 32px at alpha 0.25, with `shadow-card` and `shadow-control` scaled down from it.
- An inner glow stands in for a specular line: pair `shadow-panel` with `glow-panel`, `shadow-card` with `glow-card`, `shadow-control` with `glow-control`. Never add a hard highlight line.
- Dividers are wavy lines, a tiled sine, in `border-strong` (under title bars, headings, tabs and table headers) or `border` (between rows). Never draw a straight hairline rule.
- A title bar is a slightly deeper strip, `titlebar-fill`, with a wavy divider beneath and `shadow-titlebar` under it. Its title is italic and never smaller than the body copy.
- Pressed controls and the insides of wells and tracks take `shadow-pressed`.
- Every pane has an edge the eye can trace all the way round, corners included. Do not clip a pane's shadow with `overflow: hidden` on its parent.

### Typography

- One old-style serif does everything: `font-serif` (Palatino Linotype, Book Antiqua, Georgia).
- Display and titles are weight 400, set italic, so they read as written rather than set: `display`, `heading-1`, `heading-2`, `heading-3`, `title`. This is the only italic display in the family; do not make it bold or upright.
- Body is upright at weight 400: `body-large`, `body`, `small`. Labels and buttons are upright bold: `label`.
- The scale ratio is 1.25. Body leading is 1.6.
- Numeric readouts use `font-mono` with tabular figures (the `readout` style).
- The fonts are system faces, so the system ships no font files.

### Spacing and layout

- Card and panel padding is `space-5` by `space-6`; fields sit `space-5` apart; page sections sit `space-7` apart.
- A label sits above its control with `space-2` between. Never put a label inside the control or to its left.
- Let panes sit a little apart and unaligned rather than locked to a tight grid.

### Mode

- Three modes are designed: light, dark and hybrid. Hybrid is dusk: light text on a mid-tone ground at about L 0.40.
- The ground stays warm in every mode. The dark ground is a deep bark brown, not a cool charcoal.
- The default is System, which follows the operating system between light and dark. System never resolves to hybrid.

### States

- Hover lifts a control 1px and deepens its shadow. Pressed drops it 1px into `shadow-pressed`.
- Focus is always visible: a solid 2px `focus` ring, 3px off the control. It holds 3:1 on every pane, on the ground and over the blobs. Never remove it.
- Disabled goes flat: `surface-3`, no glow, no shadow.
- Selected sits on `primary-soft` with `on-primary-soft`, except the selected segment, which is a three-stop gradient of `primary-bright`, `primary` and `primary-strong` carrying `on-primary`.
- Under `prefers-reduced-motion` every transition is off.

### Iconography

- The system ships no icon set and no logo. Set a product name in plain italic `font-serif` type.
- The only drawn marks are the Prism glyph (an outlined triangle with two short lines), the select chevron, the checkbox tick, the status dot and the wavy divider. Do not add emoji or decorative icons.

### Using the files

- Load `tokens.css`, then `components/bundle.css`, then `components/bundle.js`. The bundle is a classic script with no dependencies; it sets `window.Organic`.
- Components are plain HTML with `og-` classes. Each component's README gives the markup.
- Call `Organic.Prism.restore()` in the document head and `Organic.Prism.mount()` when the body exists. Every page of an Organic product carries the Prism control panel.
- `Organic.init()` wires tabs, segmented controls marked `data-auto`, and slider fills. It runs once on load; call it again for markup added later.
- `Organic.palette.generate({ mode, mix, hue, contrast, chroma, palette })` returns every colour and shadow for any setting. In this system the Analogous mixing model places the accent 60 degrees from the brand hue.

### Do not

- Perfect rectangles and identical corners.
- Straight hairline rules.
- Flat untextured surfaces, or a cool ground.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler.
