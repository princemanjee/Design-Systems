Hyperreal 3D is a brand-neutral design system of light on physical objects: every panel, card and control is a slab with visible depth, standing in a lit studio. Set the hue in the Prism control panel and the room and the objects re-colour together.

## The idea

Light on a physical object. Every object has width, height and visible depth; an object with no perceivable depth is 2D and does not belong here. Spend the boldness on that one idea; keep everything else disciplined.

## Colour

Every colour is generated in OKLCH from one brand hue (default 263°). Nothing is a hand-picked hex value: change the hue and the whole system re-colours, and it is still Hyperreal 3D.

- Near-white glossy faces (L 0.985, a hair of the brand hue) standing in a coloured room, so they read as white plates (`surface-1`). In Dark the faces sit at L 0.20 to 0.27.
- Chroma slightly raised, about 1.1 of standard. The accent is analogous, +30°.
- Sides take the face's own hue, mixed toward `side-light` on the top face and toward `side-dark` on the left face, darkening toward the floor.
- Semantic colours sit near fixed hues (success 145°, warning 75°, danger 27°) and lean up to 10° toward the brand hue. Each comes as a fill (`success`), the text on it (`on-success`), a tint (`success-soft`) and the text on the tint (`success-ink`). Always pair a status colour with a word.
- Contrast is fitted, not hoped for. At AA, `text`, `text-2`, `text-muted` and `primary-strong` meet 4.5:1 on every surface, and `border-strong` and `focus` meet 3:1. AAA raises these to 7:1 and 4.5:1. Every fill carries an `on-` token that meets the text target on it. The engine was checked across all modes, both contrast levels, all three mixing models, every 15° of hue, every swatch and every palette: no failing pair.
- Roles: `bg`, `surface-1` to `surface-3`, `border`, `border-strong`, `text`, `text-2`, `text-muted`, `primary`, `primary-hover`, `primary-strong`, `primary-soft`, `accent`, `success`, `warning`, `danger`, `focus`, and the text colour for each fill.

## Environment

- A studio: a wall meeting a floor at a horizon two thirds of the way down (`env-1` to `env-2`, then `env-3` to `env-4`), with a band of light along the top (`env-5`).
- Light studio: the wall runs L 0.94 at the ceiling to 0.78 at the floor. Dark studio: about L 0.30 to 0.12. The light studio is a real room, not the dark one inverted.
- The page takes the studio light falling down it. No ruled grid.

## Surfaces and material

- Every box is a slab seen from a camera high and to the left: its top face and its left face show as slivers beside the front face, the same on every object.
- Depth by object: panels 8px thick, sections 7, cards 6, title bars 5, controls 4. The nearer and smaller the object, the thinner the plate. Each lands on a contact shadow.
- Faces carry a bevel pair (`bevel`): white at 60% along the top edge and black at 18% along the bottom in Light; white at 35% and black at 40% in Dark.
- Four stacked shadows at 2, 6, 16 and 40px blur with alphas 0.35, 0.30, 0.25 and 0.20 (`panel-shadow`), scaled down for smaller objects.
- Title bars float: they stand off their box by 2% (at least 6px), sit higher, cast a deeper shadow (`titlebar-shadow`), take a specular bloom at the top-left corner (`titlebar-highlight`), and their lettering is extruded in three 1px steps.
- Fields are recessed: the far inner walls show, lit from the top.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Material tokens per object: `panel-`, `card-`, `control-` and `titlebar-` each have `-fill`, `-edge`, `-highlight`, and a matching `-shadow`. Components use them through the classes `hyp-m-panel`, `hyp-m-card`, `hyp-m-section`, `hyp-m-titlebar`, `hyp-m-control`, `hyp-m-field` and `hyp-m-overlay`; put the same classes on your own elements to make them of the same stuff.

## Typography

A system sans with strong weight contrast: Segoe UI, then system-ui. Display 700 over regular body. Title text is never smaller than content text. Scale ratio 1.25, body leading 1.5.

- Families: `display`: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif; `body`: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif; `mono`: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace.
- No web fonts: the stack is the system faces named above.
- Set text with the type classes: `hyp-display` for hero lines, `hyp-title-1` to `hyp-title-3` for headings and title bars, `hyp-body-lg` for leads, `hyp-body` for running text, `hyp-label` for controls, `hyp-small` for hints and metadata, `hyp-mono` for figures.
- Sentence case everywhere. No tracked all-caps labels.

## Spacing and radii

- Spacing steps `space-1` to `space-8`: 6, 12, 18, 24, 32, 44, 64, 88px. This is the airiest scale in the family: labels sit above their controls with `space-2` between, and objects keep `space-5` apart so their sides and contact shadows have room.
- Radii: `radius-control` 8px, `radius-card` 10px, `radius-panel` 14px, `radius-pill` for badges and tracks.

## Modes

- Light: white plates in a pale coloured studio.
- Dark: faces at L 0.25 in a studio running L 0.30 to 0.12, the top faces catching the light.
- Hybrid: a dusk mode, light text on mid-tone faces in a studio around L 0.40.
- System follows the operating system between Light and Dark and never resolves to Hybrid. It is the default.

## States, focus and motion

- Rest, hover, pressed, focus, disabled and selected exist on every control. Hover lifts a control: the plate thickens to 5px and the face comes 1px toward you. Pressed pushes the face back until the plate is 1px thick. Selected sits pressed with a `primary-soft` face.
- Focus is always visible: a 2px solid `focus` ring offset from the control, at least 3:1 on every surface it can land on.
- Disabled controls drop to 48% opacity and take no input.
- Motion is short (150 to 220ms, ease) and only on shadows, transforms and colour. Under `prefers-reduced-motion: reduce` every transition and animation is off.

## The Prism control panel

Every page carries it: a 48px round trigger fixed 20px from the bottom-left corner (44px and 16px below 768px wide), and a 360px panel that opens above it. It is the one control surface the family shares; its surface is drawn in this system's material.

- Sections, in order: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360° with a readout), Contrast (AA, AAA), Swatches (twelve single-hue chips) and Palettes (seven fixed schemes), then Reset to defaults.
- Defaults: System, Analogous, 263°, AA.
- Analogous is +30°, as in the family panel. Split-comp (+150°) and Complement (+180°) work as elsewhere.
- A swatch sets the hue and the chroma level (its chroma divided by Royal Default's 0.18). A palette applies fixed primary and accent colours instead; while one is active, Hue and Mixing model dim to 40% and take no input. The engine still fits lightness so text keeps its contrast.
- Dragging the hue only moves the readout; the palette regenerates on release.
- Every change regenerates the palette, writes it as custom properties on the root element, sets `data-theme` to the resolved mode, and saves the state to localStorage under `prism-family/hyperreal-3d`.

## Using it in a page

Load `tokens.css`, then `components/bundle.css`, then React 18, then `components/bundle.js`. Restore the saved look in the head, before anything paints:

```html
<script src="components/bundle.js"></script>
<script>Hyperreal3D.engine.restore()</script>
```

Wrap the page in `hyp-env` (the environment background), then use the components from `window.Hyperreal3D`. Mount `Hyperreal3D.PrismPanel` once. To drive the theme from your own code, call `Hyperreal3D.engine.set({ hue: 145 })` or `Hyperreal3D.engine.set({ palette: "christmas" })`; `engine.compute(state)` returns the full token map without applying it.

## Voice and content

This family is brand-neutral: it is meant to be dropped onto any project and tuned with the hue. Write interface copy plainly.

- Sentence case for every label, title and button.
- Say what happens: "Delete project", not "Confirm". Errors say how to fix the problem.
- No emoji as decoration, no arrows on buttons, no tracked capitals.
- The family ships no logos. Set a product name in plain type in the navigation bar.

## Iconography

No icon set is bundled. The one glyph in the system is the Prism mark on the trigger: an outlined triangle with two short horizontal lines inside, the lower one fainter, drawn at a 1.6px stroke in `currentColor`. If a project brings an icon set, use outline icons at the same stroke weight and colour them with `text-2`, never with a fill colour.

## Do not

- Flat sheets with a drop shadow passed off as 3D.
- Cramped controls and labels.
- Faint shadows that do not lift an object off its surface.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. None of them is this style's material.

## Decisions where the brief left room

- The slab sides are drawn with two pseudo-elements on every material object, so a consumer's own `::before` and `::after` on those elements will be overridden. Wrap your content instead.
- Scrolling containers hold their slab on an outer element and scroll an inner one, so the sides are never clipped.
