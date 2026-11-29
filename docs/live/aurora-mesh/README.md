Aurora Mesh is a brand-neutral design system built on a mesh of neighbouring hues glowing into each other across the whole room, seen through light veils. Set the hue in the Prism control panel and the whole mesh moves with it.

## The idea

The mesh. Neighbouring hues glowing into each other across the whole room, seen through light veils. Spend the boldness on that one idea; keep everything else disciplined.

## Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Aurora Mesh.

- Surfaces are white (L 0.99, chroma 0.006): every drop of colour is in the mesh behind them (`surface-1`, `panel-fill` at alpha 0.7).
- Chroma runs high, about 1.35 of standard. The accent is the brand hue minus 45° under the Analogous model.
- The mesh hues are neighbours, never a rainbow: the brand hue, +40°, minus 45° and +20°, all within 50° of the seed (`env-1` to `env-5`).
- Text contrast is measured where text really lands: on a veil, over the page veil, over the strongest mesh stop. That composite is the ground the engine fits against.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

## Environment

- Five radial stops centred at 10%/20%, 80%/15%, 30%/85%, 85%/80% and 50%/50% of the viewport, over `env-base`.
- Each stop has chroma 0.08 or more at alpha 0.5, at L 0.51 to 0.59 in Light and 0.38 to 0.46 in Dark, and fades over 88% of its radius so neighbours meet in the middle of the room. The mesh covers the whole viewport.
- It animates once on load (2.8s) and then rests.
- The page is a veil too (`page-veil`, class `aur-page`), so the mesh is visible where the work happens.

## Surfaces and material

- Panels: a translucent veil at alpha 0.7 with a 20px backdrop blur.
- Edge: 1px white at 35% (18% in Dark), with a cast shadow that has real reach: 32px down, 64px blur (`panel-shadow`).
- Cards: the same veil. Controls: a veil carrying text in the primary colour (`primary-strong`).
- Corners round; borders hairline.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `aur-m-panel`, `aur-m-card`, `aur-m-section`, `aur-m-titlebar`, `aur-m-control`, `aur-m-field` and `aur-m-overlay`; put the same classes on your own elements to make them of the same stuff.

## Typography

A hairline display set wide: Segoe UI Light, then Helvetica Neue, at weight 300 with 0.02em tracking, over a regular sans body. The weight is the voice. Scale ratio 1.333, body leading 1.55.

- Families: `display`: "Segoe UI Light", "Helvetica Neue", "Work Sans", Helvetica, Arial, sans-serif; `body`: "Segoe UI", "Helvetica Neue", "Work Sans", Helvetica, Arial, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- Hosted faces, loaded by `bundle.css` from Google Fonts: Work Sans (Google Fonts, 300 to 600): the fallback that keeps the hairline display on systems without Segoe UI Light or Helvetica Neue.
- Set text with the type classes: `aur-display` for hero lines, `aur-title-1` to `aur-title-3` for headings and title bars, `aur-body-lg` for leads, `aur-body` for running text, `aur-label` for controls, `aur-small` for hints and metadata, `aur-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

## Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` 12px, `radius-card` 18px, `radius-panel` 24px, `radius-pill` for badges and tracks.

## Modes

- Light: veils of near-white over a bright mesh.
- Dark: dark veils (L 0.20) over a mesh at L 0.38 to 0.46.
- Hybrid: a dusk mode, light text on a mid-tone ground at L 0.40.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

## States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover thickens the veil and lengthens the cast shadow; pressed thins it and sinks 1px; selected carries a `primary-strong` hairline and label.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off, including the mesh entrance.

## The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous uses this system's own minus 45° step. Split-comp (+150°) and Complement (+180°) work as in the rest of the family. The mesh always stays within 50° of the brand hue.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/aurora-mesh`.

## Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>AuroraMesh.engine.restore()</script>
```

Wrap the page in `aur-env` (the environment background) and the working area in `aur-page` (the page veil), then use the components from `window.AuroraMesh`. Mount `AuroraMesh.PrismPanel` once. To drive the theme from your own code, call `AuroraMesh.engine.set({ hue: 145 })` or `AuroraMesh.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

## Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

## Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

## Do not

- A rainbow, or a mesh confined to the corners with white in the middle.
- Opaque cards that cover the mesh.
- Heavy display weights.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

## Decisions where the brief left room

- The family panel defines Analogous as +30°; this system's brief sets its accent at minus 45°, so its Analogous model uses minus 45°.
- Work Sans 300 is loaded as a final fallback so the hairline display survives on systems without Segoe UI Light or Helvetica Neue Light. It is an addition to the brief.
- Under a fixed palette the mesh is drawn from the palette's two anchor hues and the hues between them.
