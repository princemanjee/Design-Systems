Neomorphic is a brand-neutral design system of soft extrusion: every panel, card and control is moulded from one matte ground and modelled only by light. Set the hue in the Prism control panel and it becomes any project's system.

## The idea

Soft extrusion. Nothing is drawn; everything is pressed into the surface or raised out of it, and light does all the modelling. Spend the boldness on that one idea; keep everything else disciplined.

## Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Neomorphic.

- The ground is a warm neutral, deliberately not white: L 0.93, chroma 0.01, held at hue 70° whatever the brand hue is (`bg`). A dual shadow needs room to push a highlight up and a shade down.
- The accent is the brand hue itself, never a second hue: under Analogous, `accent` is the primary hue at a lighter, softer step. Chroma is damped to 0.85 of standard.
- Panels are the ground's own tone (`surface-1` equals `bg`); `surface-2` and `surface-3` are 0.025 and 0.05 L deeper for wells.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

## Environment

- A flat, matte ground in exactly one tone (`env-1`). No gradient: the shadows need a uniform field.
- Nothing is ruled on the page. A moulded surface has no grid.

## Surfaces and material

- Panels are raised by a dual shadow: 12px offset, 24px blur (`panel-shadow`). The dark side (`shade`) sits 0.2 L below the surface at alpha 0.55 (0.7 in Dark); the light side (`highlight`) is the surface's own hue lifted 0.08 L at alpha 0.9, or 0.12 at alpha 1 in Dark.
- A 1px rim at alpha 0.12 (`border`) so corners can be traced. The rim never does the work the shadows should.
- Cards are inset, pressed into the panel (`card-shadow`). Fields and rails are inset wells (`field-shadow`).
- Buttons stand raised at rest (`control-shadow`), lift further on hover, and press in when pushed (`control-shadow-pressed`). A selected control presses deeper (`control-shadow-selected`).
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `neo-m-panel`, `neo-m-card`, `neo-m-section`, `neo-m-titlebar`, `neo-m-control`, `neo-m-field` and `neo-m-overlay`; put the same classes on your own elements to make them of the same stuff.

## Typography

A rounded geometric sans: Nunito, then Segoe UI Rounded and Trebuchet MS. Display weight 700. Scale ratio 1.25, body leading 1.55.

- Families: `display`: "Nunito", "Segoe UI Rounded", "Trebuchet MS", system-ui, sans-serif; `body`: "Nunito", "Segoe UI Rounded", "Trebuchet MS", system-ui, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- Hosted faces, loaded by `bundle.css` from Google Fonts: Nunito (Google Fonts, 400, 600, 700, 800).
- Set text with the type classes: `neo-display` for hero lines, `neo-title-1` to `neo-title-3` for headings and title bars, `neo-body-lg` for leads, `neo-body` for running text, `neo-label` for controls, `neo-small` for hints and metadata, `neo-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

## Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` 14px, `radius-card` 22px, `radius-panel` 30px, `radius-pill` for badges and tracks.

## Modes

- Light: the warm ground at L 0.93.
- Dark: the same warm neutral at L 0.30, the highlight lifted 0.12 at full alpha so the extrusion survives.
- Hybrid: a dusk mode, light text on a mid-tone ground at L 0.42.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

## States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover deepens the raise; pressed and selected push the control into the surface, selected deepest. Selection also carries colour (`primary-strong` text or a 2px `primary` inset ring) so it never depends on shadow alone.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

## The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous here means no second hue (accent = brand hue), because this system's own rule is "the accent is the brand hue itself". Split-comp (+150°) and Complement (+180°) move the accent as in the rest of the family.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/neomorphic`.

## Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Neomorphic.engine.restore()</script>
```

Wrap the page in `neo-env` (the environment background), then use the components from `window.Neomorphic`. Mount `Neomorphic.PrismPanel` once. To drive the theme from your own code, call `Neomorphic.engine.set({ hue: 145 })` or `Neomorphic.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

## Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

## Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

## Do not

- Borders or fills doing the job of the shadows.
- Pure white highlights, or shadows so faint the extrusion disappears.
- Low-contrast text. The surfaces are soft; the text still meets AA.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

## Decisions where the brief left room

- The brief puts the light side at the surface lifted 0.08 L; at L 0.93 that would be L 1.01, which is pure white. The lift is capped at L 0.985 so the highlight is never white.
- The brief says controls are inset. Fields, rails and tracks are inset; buttons stand raised at rest and press in on use, because a button that starts pressed has nowhere left to go. Selected controls press deepest, as the brief asks.
- Interface edges must meet 3:1, which a soft shadow cannot. Text fields, checkboxes, radios, switch and slider tracks carry a 1px `border-strong` lip for that reason only; panels and cards keep the 0.12 rim.
