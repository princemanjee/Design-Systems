# Glass Design System

> Coloured light passing through frosted panes.

**[Download Glass Design System.zip](https://github.com/princemanjee/Design-Systems/raw/main/Glass%20Design%20System.zip)** (478 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#glass-design-system) · [All design systems](../README.md)

![Glass Design System cover](../previews/glass-design-system.png)

Glass is one of a family of 16 design systems that share a single control surface, the Prism control panel, and nothing else. Its idea: **light passing through frosted panes**. A viewer should remember coloured light behind glass, softened by the pane in front of it. Boldness is spent on that; everything else is disciplined.

## At a glance

| | |
|---|---|
| Folder in the zip | `Glass Design System/` |
| Themes | Light, Dark, Hybrid |
| Components | 32 |
| Runtime | React 18, global `window.GlassDesignSystem_6bca8c` |
| Colour tokens | 49 |
| Type families | `sans`, `display`, `mono` |
| Assets | notes |

## How to use it

1. Download [`Glass Design System.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Glass%20Design%20System.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

3. The components are on `window.GlassDesignSystem_6bca8c` and render with React 18. Every component's props are in `api/components/<Name>.md` and the types in `components/index.d.ts`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.
5. Bundled assets: `assets/notes/`.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Light | Dark | Hybrid | Use |
|---|---|---|---|---|
| `bg` | `oklch(0.985 0.012 245)` | `oklch(0.16 0.03 245)` | `oklch(0.4 0.07 245)` | Page ground under the environment; near-colourless, 18° cooler than the brand hue. Computed from --hue. |
| `surface-1` | `oklch(0.97 0.014 245)` | `oklch(0.2 0.03 245)` | `oklch(0.44 0.06 245)` | Opaque surface, first step above the ground. |
| `surface-2` | `oklch(0.945 0.014 245)` | `oklch(0.235 0.03 245)` | `oklch(0.48 0.06 245)` | Opaque surface, second step. |
| `surface-3` | `oklch(0.915 0.014 245)` | `oklch(0.27 0.03 245)` | `oklch(0.52 0.06 245)` | Opaque surface, third step. |
| `border` | `oklch(0.32 0.04 263 / 0.14)` | `oklch(0.92 0.04 263 / 0.16)` | `oklch(0.95 0.04 263 / 0.18)` | Hairline dividers; the edge under title bars. |
| `border-strong` | `oklch(0.32 0.06 263 / 0.72)` | `oklch(0.92 0.06 263 / 0.5)` | `oklch(0.95 0.06 263 / 0.55)` | Form-control edges that need 3:1; a tinted translucent stroke, never grey. |
| `text` | `oklch(0.24 0.03 263)` | `oklch(0.97 0.03 263)` | `oklch(0.98 0.03 263)` | Body text and headings on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`). |
| `text-secondary` | `oklch(0.36 0.03 263)` | `oklch(0.86 0.03 263)` | `oklch(0.92 0.03 263)` | Secondary text and descriptions on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`). |
| `text-muted` | `oklch(0.44 0.025 263)` | `oklch(0.78 0.025 263)` | `oklch(0.86 0.025 263)` | Hints, captions and metadata on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`). |
| `primary` | `oklch(0.5 0.16 263)` | `oklch(0.76 0.16 263)` | `oklch(0.86 0.16 263)` | Primary fill: primary buttons, selected rings. Text on it uses `on-primary`. |
| `primary-strong` | `oklch(0.43 0.16 263)` | `oklch(0.83 0.16 263)` | `oklch(0.92 0.16 263)` | Hover state of the primary fill. Text on it uses `on-primary`. |
| `primary-soft` | `oklch(0.5 0.16 263 / 0.16)` | `oklch(0.76 0.16 263 / 0.16)` | `oklch(0.86 0.16 263 / 0.16)` | Selected and tinted backgrounds; text selection. |
| `primary-text` | `oklch(0.44 0.16 263)` | `oklch(0.84 0.16 263)` | `oklch(0.9 0.16 263)` | Links and primary-toned text on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`); the focus ring. |
| `on-primary` | `oklch(1 0.02 263)` | `oklch(0.18 0.02 263)` | `oklch(0.2 0.02 263)` | Text on `primary` and `primary-strong`. |
| `on-primary-gradient` | `oklch(1 0 0)` | `oklch(1 0 0)` | `oklch(1 0 0)` | Text on the three-stop primary gradient (--primary-gradient in the stylesheet), as on the selected segmented-control item. |
| `accent` | `oklch(0.5 0.16 298)` | `oklch(0.76 0.16 298)` | `oklch(0.86 0.16 298)` | Accent fill, analogous at hue + 35°. Text on it uses `on-accent`. |
| `accent-soft` | `oklch(0.5 0.16 298 / 0.16)` | `oklch(0.76 0.16 298 / 0.16)` | `oklch(0.86 0.16 298 / 0.16)` | Accent-tinted backgrounds, as on accent badges. |
| `accent-text` | `oklch(0.44 0.16 298)` | `oklch(0.84 0.16 298)` | `oklch(0.9 0.16 298)` | Accent-toned text on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`) and on `accent-soft`. |
| `on-accent` | `oklch(1 0.02 298)` | `oklch(0.18 0.02 298)` | `oklch(0.2 0.02 298)` | Text on `accent`. |
| `success` | `oklch(0.5 0.14 154.44)` | `oklch(0.76 0.14 154.44)` | `oklch(0.86 0.14 154.44)` | Success fill, near 145°. Text on it uses `on-success`. |
| `success-soft` | `oklch(0.5 0.14 154.44 / 0.16)` | `oklch(0.76 0.14 154.44 / 0.16)` | `oklch(0.86 0.14 154.44 / 0.16)` | Success-tinted backgrounds. |
| `success-text` | `oklch(0.44 0.13 154.44)` | `oklch(0.84 0.13 154.44)` | `oklch(0.9 0.13 154.44)` | Success-toned text on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`) and on `success-soft`. |
| `on-success` | `oklch(1 0.02 154.44)` | `oklch(0.18 0.02 154.44)` | `oklch(0.2 0.02 154.44)` | Text on `success`. |
| `warning` | `oklch(0.5 0.13 86.28)` | `oklch(0.76 0.13 86.28)` | `oklch(0.86 0.13 86.28)` | Warning fill, near 75°. Text on it uses `on-warning`. |
| `warning-soft` | `oklch(0.5 0.13 86.28 / 0.18)` | `oklch(0.76 0.13 86.28 / 0.18)` | `oklch(0.86 0.13 86.28 / 0.18)` | Warning-tinted backgrounds. |
| `warning-text` | `oklch(0.44 0.11 86.28)` | `oklch(0.84 0.11 86.28)` | `oklch(0.9 0.11 86.28)` | Warning-toned text on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`) and on `warning-soft`. |
| `on-warning` | `oklch(1 0.02 86.28)` | `oklch(0.18 0.02 86.28)` | `oklch(0.2 0.02 86.28)` | Text on `warning`. |
| `danger` | `oklch(0.5 0.19 36.44)` | `oklch(0.76 0.19 36.44)` | `oklch(0.86 0.19 36.44)` | Danger fill, near 27°: destructive buttons. Text on it uses `on-danger`. |
| `danger-strong` | `oklch(0.43 0.19 36.44)` | `oklch(0.83 0.19 36.44)` | `oklch(0.92 0.19 36.44)` | Hover state of the danger fill. Text on it uses `on-danger`. |
| `danger-soft` | `oklch(0.5 0.19 36.44 / 0.16)` | `oklch(0.76 0.19 36.44 / 0.16)` | `oklch(0.86 0.19 36.44 / 0.16)` | Danger-tinted backgrounds. |
| `danger-text` | `oklch(0.44 0.17 36.44)` | `oklch(0.84 0.17 36.44)` | `oklch(0.9 0.17 36.44)` | Error messages and danger-toned text on `bg`, `surface-1` to `surface-3` and the glass veils (`panel-fill`, `card-fill`, `control-fill`) and on `danger-soft`. |
| `on-danger` | `oklch(1 0.02 36.44)` | `oklch(0.18 0.02 36.44)` | `oklch(0.2 0.02 36.44)` | Text on `danger` and `danger-strong`. |
| `focus-ring` | `oklch(0.44 0.16 263)` | `oklch(0.84 0.16 263)` | `oklch(0.9 0.16 263)` | The 2px focus ring, offset 2px, on every surface. |
| `glass-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.22)` | The 1px white edge around every glass surface. |
| `panel-fill` | `oklch(1 0.01 245 / 0.5)` | `oklch(0.22 0.03 245 / 0.4)` | `oklch(0.27 0.05 245 / 0.42)` | The veil at panel alpha: panels and the NavBar strip. |
| `panel-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.22)` | Edge of panels. |
| `card-fill` | `oklch(1 0.01 245 / 0.64)` | `oklch(0.22 0.03 245 / 0.52)` | `oklch(0.27 0.05 245 / 0.54)` | The veil at card alpha: cards. |
| `card-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.22)` | Edge of cards. |
| `control-fill` | `oklch(1 0.01 245 / 0.56)` | `oklch(0.22 0.03 245 / 0.36)` | `oklch(0.27 0.05 245 / 0.38)` | The veil at control alpha: secondary buttons, inputs and other controls at rest. |
| `control-fill-hover` | `oklch(1 0.01 245 / 0.74)` | `oklch(0.22 0.03 245 / 0.54)` | `oklch(0.27 0.05 245 / 0.56)` | Controls on hover: a denser veil. |
| `control-fill-pressed` | `oklch(1 0.01 245 / 0.42)` | `oklch(0.22 0.03 245 / 0.22)` | `oklch(0.27 0.05 245 / 0.24)` | Controls when pressed: a thinner veil. |
| `control-edge` | `oklch(1 0 0 / 0.35)` | `oklch(1 0 0 / 0.18)` | `oklch(1 0 0 / 0.22)` | Edge of controls. |
| `titlebar-fill` | `oklch(1 0.01 245 / 0.22)` | `oklch(0.22 0.03 245 / 0.22)` | `oklch(0.27 0.05 245 / 0.22)` | Title bars: a lighter veil, never a colour fill. |
| `titlebar-edge` | `oklch(0.32 0.04 263 / 0.14)` | `oklch(0.92 0.04 263 / 0.16)` | `oklch(0.95 0.04 263 / 0.18)` | The hairline beneath a title bar. |
| `overlay-fill` | `oklch(1 0.01 245 / 0.84)` | `oklch(0.22 0.03 245 / 0.72)` | `oklch(0.27 0.05 245 / 0.74)` | Overlays: dialogs, toasts, tooltips, the Prism panel and its trigger. |
| `scrim` | `oklch(0.2 0.05 263 / 0.32)` | `oklch(0.2 0.05 263 / 0.32)` | `oklch(0.2 0.05 263 / 0.32)` | The scrim behind a dialog. |
| `lamp-1` | `oklch(0.58 0.15 263 / 0.72)` | `oklch(0.58 0.15 263 / 0.7)` | `oklch(0.58 0.15 263 / 0.7)` | Environment lamp in the primary hue. Background light only, never under text without glass in front. |
| `lamp-2` | `oklch(0.58 0.15 298 / 0.72)` | `oklch(0.58 0.15 298 / 0.7)` | `oklch(0.58 0.15 298 / 0.7)` | Environment lamp in the accent hue. |
| `lamp-3` | `oklch(0.58 0.15 208 / 0.72)` | `oklch(0.58 0.15 208 / 0.7)` | `oklch(0.58 0.15 208 / 0.7)` | Environment lamp in the companion hue (hue − 55°). |

## Typography

| Family | Stack |
|---|---|
| `sans` | "Segoe UI Variable Text","Segoe UI","Open Sans",system-ui,sans-serif |
| `display` | "Segoe UI Variable Display","Segoe UI Variable Text","Segoe UI","Open Sans",system-ui,sans-serif |
| `mono` | ui-monospace,monospace |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `type-display` | 3.052rem / 1.15 | 600 |  | Display lines. |
| `type-h1` | 2.441rem / 1.15 | 600 |  | Heading one. |
| `type-h2` | 1.953rem / 1.15 | 600 |  | Heading two. |
| `type-h3` | 1.563rem / 1.15 | 600 |  | Heading three. |
| `type-title` | 1.25rem / 1.25 | 600 |  | Titles of cards, panels and dialogs. |
| `type-body` | 1rem / 1.5 | 400 |  | Body copy. |
| `type-body-sm` | .894rem / 1.5 | 400 |  | Secondary copy and descriptions. |
| `type-label` | .894rem / 1.25 | 600 |  | Form labels and control labels. |
| `type-caption` | .8rem / 1.5 | 400 |  | Captions and hints. |
| `type-mono` | .894rem / 1.5 | 400 |  | Degrees and readouts. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | 4px base scale, step 1. |
| `space-2` | `8px` | 4px base scale, step 2. |
| `space-3` | `12px` | 4px base scale, step 3. |
| `space-4` | `16px` | 4px base scale, step 4. |
| `space-5` | `20px` | 4px base scale, step 5. |
| `space-6` | `24px` | 4px base scale, step 6. |
| `space-8` | `32px` | 4px base scale, step 8. |
| `space-10` | `40px` | 4px base scale, step 10. |
| `space-12` | `48px` | 4px base scale, step 12. |
| `space-16` | `64px` | 4px base scale, step 16. |
| `space-20` | `80px` | 4px base scale, step 20. |
| `space-24` | `96px` | 4px base scale, step 24. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-xs` | `6px` | Smallest corners. |
| `radius-sm` | `10px` | Small corners. |
| `radius-md` | `14px` | Controls. |
| `radius-lg` | `20px` | Cards. |
| `radius-xl` | `28px` | Panels. |
| `radius-pill` | `999px` | Badges and round marks. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Button** | Actions | Glass button for actions; one primary per view, secondary glass chips for the rest. |
| **Badge** | Feedback | Small status or count label. |
| **Dialog** | Feedback | Modal dialog on a blurred scrim, for decisions that block the page. |
| **Toast** | Feedback | Transient confirmation or alert. |
| **Tooltip** | Feedback | Short hint shown on hover or keyboard focus of its child. |
| **Checkbox** | Forms | Checkbox for independent on/off choices. |
| **Field** |  |  |
| **Input** | Forms | Single-line text input with optional label, hint and error. |
| **Radio** | Forms | Radio for one choice from a short list; group with a shared name. |
| **SegmentedControl** | Forms | Radio group drawn as one glass track; the selected segment carries the three-stop primary gradient with white text. |
| **Select** | Forms | Native select styled as a glass control. |
| **Slider** | Forms | Range slider with a filled track and an 18px white thumb ringed in primary. |
| **Switch** | Forms | Switch for settings that apply immediately. |
| **Textarea** | Forms | Multi-line text input with optional label, hint and error. |
| **NavBar** | Navigation | Top navigation bar: a floating glass strip with brand, links and actions. |
| **Tabs** | Navigation | Tabs for switching between sibling views inside a panel or page. |
| **PrismTheme** |  |  |
| **PrismPanel** | Prism | The Prism control panel: the live theme control every Glass page carries (mode, mixing model, hue, contrast, swatches, palettes, reset). |
| **Card** | Surfaces | Glass card: the panel veil at a higher alpha, for grouped content inside a page or panel. |
| **ListRow** | Surfaces | A row in a list: title, optional subtitle, leading and trailing slots. |
| **Panel** | Surfaces | The main frosted pane, with an optional glass title bar. |
| **Section** | Surfaces | Unframed page section: heading, description and content, separated from siblings by a hairline. |
| **Table** | Surfaces | Data table on a glass card with hairline rows. |
| **BrandName** | Brand |  |
| **BrandPrismMark** | Brand |  |
| **ColorsHue** |  |  |
| **ColorsModes** | Colors |  |
| **ColorsPrimary** | Colors |  |
| **MaterialsEdge** | Materials |  |
| **MaterialsEnvironment** | Materials |  |
| **MaterialsShadow** | Materials |  |
| **MaterialsSurfaces** | Materials |  |

Props for each component are in `Glass Design System/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#glass-design-system).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Sources

- `claude-design-prompts/01-glass.md` — the brief this system implements (attached local folder; one prompt per style, 16 in total).
- `claude-design-prompts/README.md` — family overview. It cites upstream sources not available here: `packages/theme/src/presets.ts`, `docs/DESIGN-preset-materials.md`, and `src/components/PrismPanel.astro` + `src/data/prismSwatches.ts` in princerehman.com.

The brief is prose only. There is no codebase, Figma file, logo, icon set or font file behind this system; every value was derived from the brief's rules.

### Products

One surface: a showcase site (`ui_kits/showcase/`) with a home page, a dashboard, a KYC verification form and a component library. It shows that the system works across marketing pages, data views and long forms.

### Content fundamentals

- **Plain and direct.** Say what the thing is or does. "Open dashboard", "Start verification", "Details saved".
- **Sentence case everywhere**: headings, buttons, labels, badges. No tracked all-caps labels.
- **Second person** for the reader ("your application", "Where you live now"); "we" for the product ("We will email you with the result").
- **Buttons are verb + object**, two or three words, with no arrows or decorative icons: "Send message", "Submit application", "Keep editing".
- **Errors state the fix**: "Enter a valid email address", not "Invalid input".
- **Hints are short facts**: "Optional", "Applies to new submissions".
- **Numbers** use tabular figures; degrees and readouts are monospaced ("263°").
- No emoji. No exclamation marks. No marketing superlatives.

### Visual foundations

**Colour.** OKLCH only, derived from one brand hue (`--hue`, default 263°). Nothing is a hand-picked hex. The ground is near-colourless (chroma 0.012) and 18° cooler than the brand hue. Primary sits at chroma 0.16; the accent is analogous at hue + 35°. Success, warning and danger sit near 145°, 75° and 27° and lean slightly toward the brand hue. Fills flip lightness per mode (L 0.50 with white text in light; L 0.76 / 0.86 with ink text in dark / hybrid) so text on fills holds 4.5:1. `data-contrast="aaa"` pushes text further from the ground, thickens veils and dims the lamps.

**Modes.** Light, dark, and Hybrid: a dusk mode with light text on a mid-tone ground at L 0.40. Default is System (no `data-mode` attribute), which follows the OS between light and dark and never resolves to Hybrid.

**Environment.** Behind everything: three radial lamps (primary, accent and a companion hue at hue − 55°), each L 0.58, chroma ≥ 0.12, alpha 0.72, all centred inside the viewport and fixed to it. `body` gets this automatically (`--environment`). Never put glass over a plain white or flat grey page.

**Surfaces.** One translucent veil at four alphas: panel (0.50 light / 0.40 dark), card (higher), control, title bar. Backdrop blur 12–24px with saturate 1.15. Every surface has a 1px white edge (35% light, 18% dark) and a specular line along the top (white ≥ 60%), so the eye can trace the edge all the way round. No dark outer rings, no opaque grey borders. Title bars are a lighter veil with a hairline beneath, never a colour fill.

**Cards.** 20px radius, the card veil, white edge, specular top line, a soft hue-tinted shadow. Interactive cards lift 2px on hover; selected cards gain a 2px primary ring.

**Type.** A humanist sans for everything: Segoe UI Variable Text / Segoe UI, falling back to Open Sans, then system-ui. Display weight 600, scale ratio 1.25, body leading 1.5, display leading 1.15, display tracking −0.01em. No gradient text.

**Spacing and layout.** 4px base scale (`--space-1` to `--space-24`). Content max width 1120px. The NavBar floats 12px from the top as a glass strip; the Prism trigger is fixed 20px from the bottom-left; toasts go bottom-right.

**Radii.** Round: 6, 10, 14 (controls), 20 (cards), 28 (panels), pill for badges. The Prism trigger and swatch chips are always circles.

**Borders.** Hairlines only. `--border` for dividers, `--border-strong` (a tinted translucent stroke, never grey) for form-control edges that need 3:1.

**Shadows.** Soft, diffuse and tinted with the brand hue; three depths (control, card, panel). No glow, no inner shadows other than the specular line.

**Motion.** Short and quiet: 120ms for colour, 200ms for movement, ease-out `cubic-bezier(.2,.7,.2,1)`. Overlays fade in while rising 8px from 97% scale. No bounces, no looping animation. Everything is off under `prefers-reduced-motion`.

**States.** Hover: the veil gets denser (controls) or the fill moves to `--primary-strong`. Press: 1px down, shadow drops, veil thins. Focus: a 2px ring in `--focus-ring`, offset 2px, always visible. Disabled: 45% opacity, no shadow. Selected: primary-soft fill or a primary ring; segmented controls use the three-stop primary gradient with white text.

**Transparency and blur** are the material, used on every surface. They are not used on text, and there is no second decorative gradient on the panes.

**Imagery.** None supplied. If photography is added, it should sit behind glass like the lamps: saturated, soft-focus, no hard detail under text.

### Iconography

The brief defines no icon set and none ships here. The only drawn glyph is the Prism mark (an outlined triangle with two horizontal lines, the lower one fainter), specified in the brief and inlined in `PrismPanel`. Controls draw their own indicators in CSS (checkbox tick, select chevron, radio dot); close buttons use the `×` character. No emoji, no icon font, no arrows on buttons. If a product needs icons, use a 1.5px-stroke outline set such as Lucide from CDN and treat that as a substitution to confirm.

There is no logo. The name "Glass" is set in the display face wherever a mark would go.

### Theming

- Set on `<html>`: `data-mode="light|dark|hybrid"` (omit for System), `data-contrast="aaa"`, and the custom properties `--hue`, `--accent-shift` (35 / 150 / 180), `--chroma` (multiplier).
- `PrismPanel` does this live and saves to localStorage (`glass-prism-state`). `components/prism/prism-boot.js` in `<head>` restores it before first paint. `PrismTheme.apply(state)` themes without the panel.
- A nested element with `data-mode` plus class `gl-env` renders its own mode.

### Index

- `tokens.json` — colours (resolved at the default hue for Light, Dark and Hybrid), type, spacing, radii, shadows and sizes. `tokens.css` is compiled from it.
- `components/bundle.css` — the one stylesheet consumers link, after `tokens.css`. It holds what the former `styles.css`, `tokens/` sheets, `components/components.css` and `components/prism/prism.css` held: the hue-driven colour and material rules, base styles, component classes (`gl-*`) and all states.
- `components/bundle.js` — the component bundle; defines `window.GlassDesignSystem_6bca8c`.
- `components/<Name>/` — one folder per component: `README.md` (usage), `<Name>.d.ts` (props), `preview.html` (live preview). The Colors, Materials and Brand previews that tokens cannot express are here too.
- `ui_kits/showcase/` — the showcase site.
- `archived/` — the former stylesheets, group cards and `guidelines/` specimen cards, kept as they were.
- `thumbnail.html`, `assets/notes/SKILL.from-standalone.md`.

#### Components

- `components/src/actions/` — Button
- `components/src/forms/` — Input, Textarea, Select, Checkbox, Radio, Switch, Slider, SegmentedControl
- `components/src/navigation/` — NavBar, Tabs
- `components/src/surfaces/` — Panel, Card, Section, ListRow, Table
- `components/src/feedback/` — Badge, Tooltip, Dialog, Toast
- `components/src/prism/` — PrismPanel (also exports PrismTheme)

#### Intentional additions

- `Field` — internal label / hint / error wrapper shared by Input, Textarea and Select.
- `PrismTheme` — the theming engine, exported so pages can theme without mounting the panel.

### Caveats

- Segoe UI Variable is not redistributable and is not on Google Fonts. Open Sans (Google Fonts) is the cross-platform fallback.
- The Prism panel spec gives Analogous as hue + 30°; Glass's own colour rule says + 35°. This system uses 35°.
- Fixed palettes re-point the primary, accent and companion hues and chroma; they do not replace every role with literal colours.
- A swatch sets hue and chroma level; its lightness is used only to paint the chip.
