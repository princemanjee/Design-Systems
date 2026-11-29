# Dark Luxury

> Depth: layers receding into black, trimmed in gold.

**[Download Dark Luxury.zip](https://github.com/princemanjee/Design-Systems/raw/main/Dark%20Luxury.zip)** (201 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#dark-luxury) · [All design systems](../README.md)

![Dark Luxury cover](../previews/dark-luxury.png)

Dark Luxury is depth: layers receding into black, trimmed in gold. Spend the boldness on that one idea and keep everything else disciplined. It is one of a family of 16 systems that share only the Prism control panel.

## At a glance

| | |
|---|---|
| Folder in the zip | `Dark Luxury/` |
| Themes | Dark |
| Components | 22 |
| Runtime | React 18, global `window.DarkLuxury` |
| Colour tokens | 54 |
| Type families | `display`, `sans`, `mono` |

## How to use it

1. Download [`Dark Luxury.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Dark%20Luxury.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.DarkLuxury` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Dark | Use |
|---|---|---|
| `bg` | `oklch(0.14 0.022 303)` | The ground: L 0.14, C 0.022, hue 40 degrees warmer than the brand hue. Always dark. |
| `surface` | `oklch(0.18 0.022 303)` | Panels and cards: opaque, one step lighter than the ground. |
| `surface-raised` | `oklch(0.22 0.023 303)` | Title bars, hovered rows, tooltips: the second step up. |
| `surface-sunken` | `oklch(0.11 0.022 303)` | Wells: inputs, tracks, the table head. A step below the ground. |
| `vignette-inner` | `oklch(0.17 0.022 303)` | Environment vignette, centre tone. |
| `vignette-outer` | `oklch(0.04 0.013 303)` | Environment vignette, edge tone: near-black, 0.13 L below the centre, reaching the viewport edge. |
| `border` | `oklch(0.512 0.07 77.4)` | Card hairline: a dim gold line. Meets the edge target on bg, surface and surface-raised. |
| `border-strong` | `oklch(0.7 0.12 77.4)` | The gold trim (same value as accent): panel rims and every control outline. |
| `inner-line` | `oklch(0.55 0.02 303)` | The 1px lighter line just inside a panel rim (about L 0.55). |
| `text` | `oklch(0.93 0.014 303)` | Primary text on every ground and surface. |
| `text-secondary` | `oklch(0.76 0.017 303)` | Supporting copy, unselected segments and tabs, labels. |
| `text-muted` | `oklch(0.62 0.017 303)` | Hints, placeholders, meta. Still meets body contrast on every ground. |
| `link` | `oklch(0.76 0.11 263)` | Brand-hued text: links, the hue readout, the current navigation item. |
| `focus` | `oklch(0.8 0.1 263)` | Focus ring: 2px solid, 3px offset, brand-hued so it never reads as gold trim. |
| `primary` | `oklch(0.44 0.144 263)` | Jewel fill for the one primary action per view. Gold rim, white text. Never a large surface. |
| `primary-strong` | `oklch(0.38 0.144 263)` | Pressed and selected primary. |
| `primary-soft` | `oklch(0.25 0.058 263)` | Selected rows and the current nav item tint. |
| `on-primary` | `oklch(0.985 0.006 263)` | Text on primary and primary-strong. |
| `on-primary-soft` | `oklch(0.86 0.03 263)` | Text on primary-soft. |
| `accent` | `oklch(0.7 0.12 77.4)` | Gold: the accent (hue + mixing offset) pulled 95% toward hue 85, L 0.70, C 0.12. A line, never a large fill. |
| `accent-soft` | `oklch(0.48 0.075 77.4)` | Dim gold for quiet rules and the measure lines. |
| `on-accent` | `oklch(0.15 0.02 77.4)` | Text on gold, for the rare small gold mark (a selected chip glyph). Gold never fills a surface. |
| `success` | `oklch(0.7 0.12 159.2)` | Success line and text near hue 145, leaning toward the brand hue. Meets body contrast as text. |
| `on-success` | `oklch(0.15 0.02 159.2)` | Text on a success fill (beads, small marks). |
| `success-soft` | `oklch(0.24 0.045 159.2)` | Success badge and toast tint. |
| `on-success-soft` | `oklch(0.84 0.05 159.2)` | Text on success-soft. |
| `warning` | `oklch(0.7 0.12 54.4)` | Warning line and text near hue 75, leaning toward the brand hue. |
| `on-warning` | `oklch(0.15 0.02 54.4)` | Text on a warning fill. |
| `warning-soft` | `oklch(0.24 0.045 54.4)` | Warning tint. |
| `on-warning-soft` | `oklch(0.84 0.05 54.4)` | Text on warning-soft. |
| `danger` | `oklch(0.7 0.144 12.1)` | Danger line and text near hue 27, leaning toward the brand hue: danger buttons are danger-lined. |
| `danger-strong` | `oklch(0.75 0.144 12.1)` | Pressed danger. |
| `on-danger` | `oklch(0.15 0.02 12.1)` | Text on a danger fill (pressed danger button). |
| `danger-soft` | `oklch(0.24 0.045 12.1)` | Danger tint: danger button hover, badge, toast. |
| `on-danger-soft` | `oklch(0.84 0.05 12.1)` | Text on danger-soft. |
| `seg-bright` | `oklch(0.52 0.144 263)` | Selected segment, top stop of the three-stop primary gradient. |
| `seg-mid` | `oklch(0.45 0.144 263)` | Selected segment, middle stop. |
| `seg-deep` | `oklch(0.38 0.144 263)` | Selected segment, bottom stop. |
| `on-seg` | `oklch(0.985 0.006 263)` | White text on the selected segment; meets body contrast on all three stops. |
| `shade` | `oklch(0.03 0.01 303)` | Shadow tone for every layered shadow (alpha never above 0.6). |
| `scrim` | `oklch(0.03 0.01 303 / 0.6)` | Dialog backdrop. |
| `measure-line` | `oklch(0.7 0.12 77.4 / 0.07)` | The page measure: one hairline every 48px. |
| `material-panel-fill` | `oklch(0.18 0.022 303)` | Panel fill. |
| `material-panel-edge` | `oklch(0.7 0.12 77.4)` | Panel rim: gold hairline. |
| `material-panel-highlight` | `oklch(0.55 0.02 303)` | Panel inner line. |
| `material-card-fill` | `oklch(0.18 0.022 303)` | Card fill. |
| `material-card-edge` | `oklch(0.512 0.07 77.4)` | Card hairline. |
| `material-card-highlight` | `oklch(0.55 0.02 303)` | Card highlight (used at the top gloss). |
| `material-control-fill` | `oklch(0.14 0.022 303)` | Controls carry no fill of their own: the ground shows through. |
| `material-control-edge` | `oklch(0.7 0.12 77.4)` | Control outline: gold line. |
| `material-control-highlight` | `oklch(0.55 0.02 303)` | Control inner line on hover. |
| `material-titlebar-fill` | `oklch(0.22 0.023 303)` | Title bar fill. |
| `material-titlebar-edge` | `oklch(0.512 0.07 77.4)` | Title bar underline. |
| `material-titlebar-highlight` | `oklch(0.55 0.02 303)` | Title bar gloss line. |

## Typography

| Family | Stack |
|---|---|
| `display` | Didot, "Bodoni MT", "Bodoni 72", Georgia, serif |
| `sans` | "Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif |
| `mono` | ui-monospace, "SF Mono", Menlo, Consolas, monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `type-title` | 67.34px / 1.05 | 400 |  | The main title only, once per page. The only tracked text in the system. |
| `type-h1` | 50.52px / 1.1 | 400 |  | Page headings. |
| `type-h2` | 37.9px / 1.2 | 400 |  | Section titles. |
| `type-h3` | 28.43px / 1.2 | 400 |  | Dialog titles, the Prism title. |
| `type-h4` | 21.33px / 1.3 | 400 |  | Panel, card and table titles; the brand in the nav bar. |
| `type-body` | 16px / 1.6 | 400 |  | Body copy. Leading 1.6. |
| `type-body-strong` | 16px / 1.6 | 600 |  | Button labels, emphasis. |
| `type-small` | 12px / 1.6 | 400 |  | Hints, meta, labels. Sentence case, no tracking. |
| `type-readout` | 12px / 1.4 | 400 | mono | Numeric readouts. Tabular figures. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Hairline gaps. |
| `space-2` | `8px` | Inside controls. |
| `space-3` | `12px` | Between chips and badges. |
| `space-4` | `16px` | Control padding, field gaps. |
| `space-5` | `24px` | Card padding. |
| `space-6` | `32px` | Panel padding. |
| `space-7` | `48px` | Section rhythm, and the measure pitch. |
| `space-8` | `64px` | Page margins. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-sm` | `3px` | Controls, segments, badges, checkboxes. |
| `radius-md` | `5px` | Cards, inputs, tooltips, toasts. |
| `radius-lg` | `8px` | Panels, dialogs, the Prism panel. |
| `radius-round` | `9999px` | Only the Prism trigger, swatch chips, radios and the slider thumb. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Button** | Actions | A gold-line control for actions; the secondary (outline, no fill) is the default and the primary is the one jewel fill per view. |
| **TextInput** | Inputs | A single-line field in a sunken well with a hairline edge that turns gold on hover and focus. |
| **Textarea** | Inputs | A multi-line field with the same well, hairline and gold focus as TextInput. |
| **Select** | Inputs | A native select dressed as the field well, with a fine gold chevron as its only mark. |
| **Checkbox** | Inputs | A 20px square well with a gold rim that fills with the primary jewel and an on-primary check when checked. |
| **Radio** | Inputs | A round well with a gold rim; the checked radio fills with primary and carries an on-primary dot. |
| **Switch** | Inputs | An immediate on/off setting: a soft-cornered track with a gold rim and a square knob that slides right when on. |
| **Slider** | Inputs | A range on a 3px line: the filled part is the gold border-strong line, the rest the dim border; the thumb is a small round pane. |
| **SegmentedControl** | Inputs | A radio group of two to four short options in one sunken track; the selected segment is the three-stop primary gradient with white text. |
| **Tabs** | Navigation | Switches between views of one subject. |
| **Card** | Containers | A hairline pane for one item: title in the display face, a line of copy, an optional footer. |
| **Panel** | Containers | The main pane of depth: opaque, one step lighter than the ground, with a gold hairline rim, a 1px lighter inner line and a lacquer gloss across its top. |
| **Section** | Containers | A titled region of a page: a display-face heading, an optional lead, a single hairline, then content. |
| **NavBar** | Navigation | The site bar: the brand in the display face, a row of links, and an end slot for one action. |
| **ListRow** | Containers | One selectable item in a list: an optional monogram, a title, a meta line and a trailing note. |
| **Badge** | Feedback | A short status word in a small soft-cornered pane, outlined in its tone. |
| **Tooltip** | Feedback | A short label that appears above its trigger on hover and keyboard focus. |
| **Dialog** | Feedback | A modal pane for one decision: the panel material at the deepest layer, over a dark scrim. |
| **Toast** | Feedback | A brief message about something that just happened: a tone lozenge, a title, one line, an optional dismiss. |
| **Table** | Containers | Rows of comparable records inside a hairline pane; the header is set off by a gold rule, the rows by dim hairlines. |
| **Prism** | Theme | The family's live theme control, drawn in Dark Luxury's panel material. |
| **Showcase** | Showcase |  |

Props for each component are in `Dark Luxury/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#dark-luxury).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Using this system

- Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`; the components are on `window.DarkLuxury`.
- Mount `DarkLuxury.Prism` once on every page. It restores a saved theme from localStorage the moment the bundle loads, before first paint.
- Never hard-code a colour. Every value is a custom property generated from the brand hue; Prism rewrites them all on `:root`.
- There is one theme, `dark`. Do not build a light variant: a light dark-luxury is a different style wearing this one's name.

### Colour

Everything is derived in OKLCH from one brand hue (default 263). Changing the hue recolours the whole system and it stays unmistakably Dark Luxury.

- **Ground.** `bg` is L 0.14, C 0.022, at a hue 40 degrees warmer than the brand hue (stepped toward the warm side along the short arc; 263 gives 303). `surface`, `surface-raised` and `surface-sunken` are one step above, two steps above and one step below it. Surfaces are never bright or saturated.
- **Gold trim.** `accent` (also `border-strong`) is the accent hue (brand hue plus the mixing offset) pulled 95% of the way to hue 85, at L 0.70 and C 0.12. Across every brand hue, swatch and palette it stays between hue 76 and 94: gold, never green or blue. Gold is a line: rims, outlines, rules, the filled part of a slider. It never fills a surface, a button or a badge.
- **Primary.** A deep jewel of the brand hue, chroma damped to 0.8 of standard, for the one primary action per view, always inside a gold rim, with `on-primary` text.
- **Semantic.** `success`, `warning` and `danger` sit near hues 145, 75 and 27, leaning 12% toward the brand hue. They are line and text colours here (each meets body contrast as text); `*-soft` tints carry badges and toasts. A status always has a word, never colour alone.
- **Contrast.** AA: body text 4.5:1, large text and interface edges 3:1. AAA raises these to 7:1 and 4.5:1. The engine solves every text and edge pair against every ground and surface; it was checked across all hues in 15-degree steps, all three mixing models, every swatch and palette, at both levels, with no failures.
- At L 0.14 the ground can hold its full 0.022 chroma at every hue. Values are gamut-mapped into sRGB, never clipped.

### Environment

The page background is a vignette (`environment-vignette`) falling from `vignette-inner` through `bg` to near-black `vignette-outer`: 0.13 L of travel, fixed to the viewport so it reaches the edges. Over it lies one `measure-line` hairline every 48px (`environment-measure`), horizontal only: a measure, not graph paper. `bundle.css` paints both on the `html` element.

### Surfaces and material

- **Panels** (`cm-panel`): opaque `material-panel-fill`, a 1px gold rim (`material-panel-edge`), a 1px lighter `inner-line` (L 0.55) just inside it, and `shadow-panel`: three layered drops at alpha 0.5, 0.45 and 0.4 (no shadow above 0.6) plus the lacquer gloss, `inset 0 20px 30px -20px` white at 8%.
- **Title bars**: `material-titlebar-fill`, a `border` underline, and the same gloss.
- **Cards**: a hairline. `material-card-fill` with the dim gold `border`, `shadow-card`, a fainter gloss.
- **Controls**: gold-line ghosts, outline and no fill (`material-control-edge`). Hover adds the `surface` fill and the inner line; pressed sinks to `surface-sunken`.
- **Corners** are soft and small: `radius-sm` 3px on controls, `radius-md` 5px on cards and fields, `radius-lg` 8px on panels. Only the Prism trigger, the swatch chips, radios and the slider thumb are round.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.

### Type

- Display: a high-contrast Didone (`--font-display`: Didot, Bodoni MT, Georgia) at weight 400 for every heading. Body: Gill Sans (`--font-sans`: Gill Sans MT, Calibri). Readouts: `--font-mono` with tabular figures.
- Scale ratio 1.333 from 16px: 12, 16, 21.33, 28.43, 37.9, 50.52, 67.34. Body leading 1.6.
- Tracking (0.06em) belongs to the main title only (`type-title`), once per page. Labels are sentence case and never tracked.
- No font files ship with the system: these are system faces, so the stacks fall back in order.

### Content

Quiet, assured, brief. Sentence case everywhere. Verb-first button labels ("Reserve a suite", "Release suite"). No exclamation marks, no emoji.

### States and focus

Every interactive component is designed at rest, hover, pressed, focus, disabled and selected; the component pages show all six. Focus is always a visible 2px `focus` ring with a 3px offset, brand-hued so it can never be mistaken for the gold trim. Under `prefers-reduced-motion` every transition and animation is off.

### Do not

- A light mode.
- Gold as a fill, or a trim that turns green or blue with the brand hue.
- Bright saturated surfaces.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. The only gradients are the vignette, the selected segment's three-stop primary and the Prism hue track.

### Iconography

The system ships no icon set and no logo: brand names are set in the display face. Its only marks are the Prism glyph (an outlined triangle with two short lines, the lower fainter), the small gold-rimmed lozenge used as a brand bead and toast tone, and the fine gold chevron in selects.
