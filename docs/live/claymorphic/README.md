Claymorphic is a brand-neutral design system of puffy clay: thick, soft, inflated objects in a coloured room. Set the hue in the Prism control panel and the clay and the room re-colour together.

## The idea

Puffy clay. Thick, soft, inflated objects you want to press. Spend the boldness on that one idea; keep everything else disciplined.

## Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Claymorphic.

- The ground is openly coloured: a pastel of the brand hue at L 0.92, chroma 0.06 (`bg`). Never neutral, never white.
- Chroma runs warm, about 1.3 of standard. The accent is analogous, +45° under the Analogous model.
- Clay faces sit lighter than the room: panels at L 0.965 (`surface-1`), cards at L 0.985 (`surface-2`), wells at L 0.89 (`surface-3`).
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

## Environment

- A soft two-tone radial of the pastel (`env-1` to `env-2`), the two tones 0.09 L apart so the falloff is visible.
- No grid on the page.

## Surfaces and material

- Opaque clay with one outer drop shadow to the bottom-right and two inner shadows: light at the top-left (inset 6px 6px 12px, light at 85%) and dark at the bottom-right (inset -6px -6px 12px, dark at 35%) (`panel-shadow`).
- No light outer shadow. That is neumorphism's word, not clay's.
- A 2px rim about 0.14 L darker than the surface (`panel-edge`, `card-edge`, `control-edge`).
- Cards are puffier than panels: deeper inner shadows (8px, `card-shadow`) on a tighter 28px radius. Controls are full pills.
- Filled buttons take their own clay: white inner light and a dark inner shade over the fill (`fill-shadow`).
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `clay-m-panel`, `clay-m-card`, `clay-m-section`, `clay-m-titlebar`, `clay-m-control`, `clay-m-field` and `clay-m-overlay`; put the same classes on your own elements to make them of the same stuff.

## Typography

A wide, friendly sans with generous counters: Verdana, then Segoe UI. Display weight 700; controls are set bold. Scale ratio 1.25, body leading 1.5.

- Families: `display`: Verdana, "Segoe UI", system-ui, sans-serif; `body`: Verdana, "Segoe UI", system-ui, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- No web fonts: the stack is the system faces named above.
- Set text with the type classes: `clay-display` for hero lines, `clay-title-1` to `clay-title-3` for headings and title bars, `clay-body-lg` for leads, `clay-body` for running text, `clay-label` for controls, `clay-small` for hints and metadata, `clay-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

## Spacing and radii

- Spacing steps `space-1` to `space-8`: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: `radius-control` full pill, `radius-card` 28px, `radius-panel` 40px, `radius-pill` for badges and tracks. Panels 40px, cards 28px, controls full pills. Cards are puffier than panels.

## Modes

- Light: the pastel room at L 0.92.
- Dark: the same hue at L 0.28, clay at L 0.34 to 0.37, the inner light raised so the puff still reads.
- Hybrid: a dusk mode, light text on a mid-tone ground at L 0.40.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

## States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover lifts the clay 2px and lengthens the drop; pressed squashes it (1px down, 98% scale) and turns the inner shadow round; selected stays pressed with `primary-strong` text, and cards and rows gain a `primary` rim.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

## The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous uses this system's own +45° step. Split-comp (+150°) and Complement (+180°) work as in the rest of the family.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/claymorphic`.

## Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Claymorphic.engine.restore()</script>
```

Wrap the page in `clay-env` (the environment background), then use the components from `window.Claymorphic`. Mount `Claymorphic.PrismPanel` once. To drive the theme from your own code, call `Claymorphic.engine.set({ hue: 145 })` or `Claymorphic.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

## Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

## Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

## Do not

- Sharp corners and hairlines.
- Flat fills with no inner shadows.
- A neutral or white ground.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

## Decisions where the brief left room

- The family panel defines Analogous as +30°; this system's brief sets its analogous accent at +45°, so its Analogous model uses +45°.
- Fields are inset clay wells with a 2px `border-strong` rim so their edge meets 3:1.
