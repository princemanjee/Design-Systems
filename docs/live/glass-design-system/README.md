# Glass Design System

Glass is one of a family of 16 design systems that share a single control surface, the Prism control panel, and nothing else. Its idea: **light passing through frosted panes**. A viewer should remember coloured light behind glass, softened by the pane in front of it. Boldness is spent on that; everything else is disciplined.

## Sources

- `claude-design-prompts/01-glass.md` — the brief this system implements (attached local folder; one prompt per style, 16 in total).
- `claude-design-prompts/README.md` — family overview. It cites upstream sources not available here: `packages/theme/src/presets.ts`, `docs/DESIGN-preset-materials.md`, and `src/components/PrismPanel.astro` + `src/data/prismSwatches.ts` in princerehman.com.

The brief is prose only. There is no codebase, Figma file, logo, icon set or font file behind this system; every value was derived from the brief's rules.

## Products

One surface: a showcase site (`ui_kits/showcase/`) with a home page, a dashboard, a KYC verification form and a component library. It shows that the system works across marketing pages, data views and long forms.

## Content fundamentals

- **Plain and direct.** Say what the thing is or does. "Open dashboard", "Start verification", "Details saved".
- **Sentence case everywhere**: headings, buttons, labels, badges. No tracked all-caps labels.
- **Second person** for the reader ("your application", "Where you live now"); "we" for the product ("We will email you with the result").
- **Buttons are verb + object**, two or three words, with no arrows or decorative icons: "Send message", "Submit application", "Keep editing".
- **Errors state the fix**: "Enter a valid email address", not "Invalid input".
- **Hints are short facts**: "Optional", "Applies to new submissions".
- **Numbers** use tabular figures; degrees and readouts are monospaced ("263°").
- No emoji. No exclamation marks. No marketing superlatives.

## Visual foundations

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

## Iconography

The brief defines no icon set and none ships here. The only drawn glyph is the Prism mark (an outlined triangle with two horizontal lines, the lower one fainter), specified in the brief and inlined in `PrismPanel`. Controls draw their own indicators in CSS (checkbox tick, select chevron, radio dot); close buttons use the `×` character. No emoji, no icon font, no arrows on buttons. If a product needs icons, use a 1.5px-stroke outline set such as Lucide from CDN and treat that as a substitution to confirm.

There is no logo. The name "Glass" is set in the display face wherever a mark would go.

## Theming

- Set on `<html>`: `data-mode="light|dark|hybrid"` (omit for System), `data-contrast="aaa"`, and the custom properties `--hue`, `--accent-shift` (35 / 150 / 180), `--chroma` (multiplier).
- `PrismPanel` does this live and saves to localStorage (`glass-prism-state`). `components/prism/prism-boot.js` in `<head>` restores it before first paint. `PrismTheme.apply(state)` themes without the panel.
- A nested element with `data-mode` plus class `gl-env` renders its own mode.

## Index

- `tokens.json` — colours (resolved at the default hue for Light, Dark and Hybrid), type, spacing, radii, shadows and sizes. `tokens.css` is compiled from it.
- `components/bundle.css` — the one stylesheet consumers link, after `tokens.css`. It holds what the former `styles.css`, `tokens/` sheets, `components/components.css` and `components/prism/prism.css` held: the hue-driven colour and material rules, base styles, component classes (`gl-*`) and all states.
- `components/bundle.js` — the component bundle; defines `window.GlassDesignSystem_6bca8c`.
- `components/<Name>/` — one folder per component: `README.md` (usage), `<Name>.d.ts` (props), `preview.html` (live preview). The Colors, Materials and Brand previews that tokens cannot express are here too.
- `ui_kits/showcase/` — the showcase site.
- `archived/` — the former stylesheets, group cards and `guidelines/` specimen cards, kept as they were.
- `thumbnail.html`, `assets/notes/SKILL.from-standalone.md`.

### Components

- `components/src/actions/` — Button
- `components/src/forms/` — Input, Textarea, Select, Checkbox, Radio, Switch, Slider, SegmentedControl
- `components/src/navigation/` — NavBar, Tabs
- `components/src/surfaces/` — Panel, Card, Section, ListRow, Table
- `components/src/feedback/` — Badge, Tooltip, Dialog, Toast
- `components/src/prism/` — PrismPanel (also exports PrismTheme)

### Intentional additions

- `Field` — internal label / hint / error wrapper shared by Input, Textarea and Select.
- `PrismTheme` — the theming engine, exported so pages can theme without mounting the panel.

## Caveats

- Segoe UI Variable is not redistributable and is not on Google Fonts. Open Sans (Google Fonts) is the cross-platform fallback.
- The Prism panel spec gives Analogous as hue + 30°; Glass's own colour rule says + 35°. This system uses 35°.
- Fixed palettes re-point the primary, accent and companion hues and chroma; they do not replace every role with literal colours.
- A swatch sets hue and chroma level; its lightness is used only to paint the chip.
