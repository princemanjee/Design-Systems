Prism is a brand-neutral design system of thick bevelled glass in a graded room under two coloured lights: deep, wet and lit. It is the system the Prism control panel comes from. Set the hue and the room, the lights and the glass re-colour together.

## The idea

Thick bevelled glass in a graded room under two coloured lights: deep, wet and lit. This is the system the control panel comes from. Spend the boldness on that one idea; keep everything else disciplined.

## Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Prism.

- The ground carries the brand hue itself: a cool white by day (L 0.97, chroma 0.02) and a navy by night (L 0.175). At hue 263 the primary is royal: L 0.50, chroma about 0.2 by day, brighter (L 0.66) at night.
- Chroma slightly raised, about 1.1 of standard. The accent is analogous, +30°. Text is deep navy ink by day and near-white by night.
- Sections are tinted with the primary at 20% (`section-fill`); nested sections with the accent at 36% (`section-nested-fill`). At night and dusk the tints use the deep end of each colour so light text holds its contrast.
- Text contrast is measured on the glass composited over every stop of the room, under both lights and inside both section tints.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

## Environment

- A 135° four-stop gradient of the background ramp (`env-1` to `env-4`), the stops stepping 0, 12, 24 and 36° of hue under the Analogous model (wider steps under Split-comp and Complement).
- Two radial lights over it: the primary at 20% 0% (`env-5`) and the accent at 80% 100% (`env-6`), at alpha 0.19.

## Surfaces and material

- Panels are thick glass: backdrop blur 12px by day, 8px at night and 10px at dusk, with saturate 150%.
- A bevel stack on every pane: inset highlights along the top (0 2px 1px, then a softer 0 4px 8px), inset shade along the bottom (0 -2px 1px, 0 -4px 8px) and side shade (3px 0 8px each side), over a deep three-layer drop: 0 8px 24px, 0 24px 64px, 0 48px 120px (`panel-shadow`).
- A wet sheen on panels, sections and cards: a 125° white from 16% to 6% at 13%, clear by 33%, over a 180° white from 10% to 3% at 11%, clear by 28%.
- Cards and controls take the same bevel at badge scale (`card-shadow`). Controls add a brand glow: 0 0 60px of the primary at low alpha (`control-shadow`).
- Corners round; borders hairline.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `pri-m-panel`, `pri-m-card`, `pri-m-section`, `pri-m-titlebar`, `pri-m-control`, `pri-m-field` and `pri-m-overlay`; put the same classes on your own elements to make them of the same stuff.

## Typography

Cormorant Garamond (Georgia fallback) for display at weight 500, Inter for body, JetBrains Mono for code and numerals. Body leading 1.6, display 1.05. Scale ratio 1.333, body leading 1.6.

- Families: `display`: "Cormorant Garamond", Georgia, serif; `body`: "Inter", system-ui, sans-serif; `mono`: "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace.
- Hosted faces, loaded by `bundle.css` from Google Fonts: Cormorant Garamond (Google Fonts, 500, 600); Inter (Google Fonts, 400, 500, 600); JetBrains Mono (Google Fonts, 400, 500).
- Set text with the type classes: `pri-display` for hero lines, `pri-title-1` to `pri-title-3` for headings and title bars, `pri-body-lg` for leads, `pri-body` for running text, `pri-label` for controls, `pri-small` for hints and metadata, `pri-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

## Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` 12px, `radius-card` 18px, `radius-panel` 26px, `radius-pill` for badges and tracks.

## Modes

- Light: cool white glass in a cool white room.
- Dark: navy glass in a navy room, the primary brightened to L 0.66.
- Hybrid: this system's own dusk, light text on a mid-tone ground at L 0.40.
- Neo: a soft neomorphic sand mode: warm matte ground, dual-shadow extrusion, no glass, no sheen, no lights.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

## States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover lifts glass 1px and widens the glow; pressed sinks it with an inner shade; selected keeps the inner shade with `primary-strong` text.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

## The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System, Neo), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous is +30°, as in the family panel. Split-comp (+150°) and Complement (+180°) also widen the steps of the room gradient.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/prism`.

## Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Prism.engine.restore()</script>
```

Wrap the page in `pri-env` (the environment background), then use the components from `window.Prism`. Mount `Prism.PrismPanel` once. To drive the theme from your own code, call `Prism.engine.set({ hue: 145 })` or `Prism.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

## Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

## Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

## Do not

- Thin flat frosted panes with a single highlight line. That is a different system, and this is not a renaming of it.
- A flat single-colour background.
- Glass with no bevel or no depth of shadow.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

## Decisions where the brief left room

- The Prism panel's subtitle here is "Phase 2", and its Mode control adds Neo, as the brief specifies.
- Neo mode switches the material, not just the colours: blur and sheen go to zero through `--glass-blur`, `--glass-saturate` and `--sheen-strength`, which the engine sets per mode.
