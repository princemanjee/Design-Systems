The ink border and the hard offset shadow. Flat colour, thick lines, nothing blurred. Spend the boldness on that one idea and keep everything else disciplined.

This system is one of a family of sixteen that share a single control surface, the Prism control panel, and nothing else. Its palette logic, materials and type are its own.

## Content fundamentals

- Write like a print shop's counter sign: short, plain, a little loud. "Print run #48 opens Monday."
- Sentence case everywhere; the poster face carries the volume, so no all-caps and no tracking.
- Concrete over clever: paper weights, colour counts, deadlines, prices.
- No exclamation marks, no emoji, no arrows on buttons.

## Colour

- Every colour is OKLCH and derived from one brand hue (default 263). Nothing is a hand-picked hex value. Changing the hue in Prism regenerates every role.
- The ground is warm newsprint, `background` L 0.97, chroma 0.026 at hue 95 whatever the brand hue is. Ink is achromatic near-black (L 0.12): `text`, `border` and `shadow-ink`.
- The style is made of colour. Cards are flat `primary` fills; controls are flat `accent` fills (the complement, hue + 180, by default). Both sit at L 0.80 to 0.85 with chroma 0.18 or more where the hue allows, and always carry ink text (`on-primary`, `on-accent`) at 4.5:1 or better.
- Gamut note: blue and violet hues cannot reach chroma 0.18 at L 0.80 in sRGB, so for them the fill drops lightness (to about L 0.68 at hue 263) to keep the colour saturated rather than go pale. Ink text still holds.
- `primary-strong` is the brand colour dark enough for links and coloured text on the ground.
- Status fills sit near fixed hues (success 145, warning 75, danger 27), lean up to 12 degrees toward the brand hue, and carry ink text.
- Dark mode keeps the fills and the ink text on them; the ground goes dark and the edges and shadows turn light (`border`, `shadow-ink` at L 0.96) so every edge still traces. Hybrid is dusk: light text on a mid-tone ground at L 0.40, with near-black hard shadows.
- Contrast: body text 4.5:1, large text and interface edges 3:1 (AA). The AAA setting in Prism raises these to 7:1 and 4.5:1. At AAA the three text brightnesses compress toward each other; that is the cost of the higher ratio.

## Environment

- Grid paper: `env-line` ink at 30% on a 24px pitch with a major line (`env-major`, 50%) every 96px. It is visible at normal laptop widths on purpose.
- `bundle.css` paints it on `body`. Text that sits directly on the grid is display size or sits in a panel.

## Surfaces and materials

- Panel: opaque `panel-fill` paper, a 3px solid ink `panel-edge`, a hard `panel-shadow` (6px 6px 0, no blur), `radius-0`. The title bar is solid ink with ground-coloured text.
- Card: a flat `card-fill` (the brand colour), 2px ink edge, `card-shadow` 4px hard offset.
- Control: 2px ink edge on a flat `accent` fill. The hard `control-shadow` appears on hover; on press the control moves 4px into it and the shadow disappears.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.
- Selected is an ink fill with ground-coloured text for buttons, list rows and cards; an `accent` fill for segments, tabs and nav links.

## Type

- `--font-display` (Impact, Arial Narrow Bold, Franklin Gothic Demi Cond) over `--font-body` (Courier New). Display at weight 900, leading 0.95; body leading 1.4. Scale ratio 1.333 from 16px: `small` 12, `body` 16, `lead` 21.33, `h3` 28.43, `h2` 37.9, `h1` 50.52, `display` 67.34.
- Never let the browser fake the weight. Impact and its fallbacks ship a single weight that is already heavy; `bundle.css` sets `font-synthesis: none` on the root so weight 900 renders the real face instead of a smeared, synthesised bold. Keep that rule on any page that uses these styles.
- Apply a style with its class (`.display`, `.body`, `.small`), compiled from tokens.json.
- These are system faces; no font files ship. Impact and Courier New are on nearly every desktop; the stack falls back to condensed sans faces.

## States and focus

- Every control has rest, hover, pressed, focus, disabled and selected. The previews show each one by class (`is-hover`, `is-pressed`, `is-focus`, `is-disabled`, `is-selected`); in real use the pseudo-classes and ARIA attributes (`:hover`, `:active`, `:focus-visible`, `disabled`, `aria-selected`, `aria-pressed`, `aria-current`) drive the same rules.
- Focus is always visible: a 3px solid `focus` outline at 3px offset, plus the hard offset on controls.
- Motion is limited to the 80ms offset and press, the switch thumb and the Prism panel opening. Under `prefers-reduced-motion` every transition is off.

## Components

All components are CSS classes in `components/bundle.css`, prefixed `nb-`. Load `tokens.css`, `bundle.css` and `bundle.js`, then write the markup each component's guidelines describe. `bundle.js` adds `window.NeoBrutalist` with the Prism controller and the palette engine; it needs no framework.

Button, TextInput, Textarea, Select, Checkbox, Radio, Switch, Slider, SegmentedControl, Tabs, Card, Panel, Section, NavigationBar, ListRow, Badge, Tooltip, Dialog, Toast and Table each have a card with every state. The Showcase page assembles the tokens, every component and a composed screen.

## Prism control panel

- Every page carries it. Call `window.NeoBrutalist.Prism.mount()` once after the body exists; pass `{ open: true }` to open it immediately.
- It regenerates the full palette from four axes (mode, mixing model, hue, contrast), sets the roles as custom properties on the root element and saves the state to `localStorage` under `prism:neo-brutalist`. `bundle.js` restores the saved state as it loads, before first paint.
- Defaults for Neo Brutalist: mode System, mixing model Complement, hue 263, contrast AA.
- A swatch sets the hue and chroma level within this style's own range. A palette applies its fixed brand and accent hues and dims Hue and Mixing model to 40% until a swatch or Reset brings them back.
- The panel body and segment tracks take `radius-0`. The trigger and the chips stay round in every style.
- Two parts of the family contract ask for things this style otherwise rules out: the selected segment is a three-stop gradient of the brand hue with white text, and palette chips are 135 degree gradients. Both stay inside the panel. The gradient stops (`segment-bright`, `segment`, `segment-deep`) are generated dark enough for white text to hold 4.5:1 (7:1 at AAA).

## Iconography

- No icon set. Words and flat shapes carry meaning: the check mark, the select indicator and the square radio are drawn in CSS.
- The one glyph is the Prism mark: an outlined triangle with two short horizontal lines inside, the lower one fainter. It is inline SVG in `bundle.js` and takes `currentColor`.
- No emoji, no decorative arrows.

## Do not

- Blur of any kind, soft shadows, gradients (the two Prism exceptions above aside).
- Rounded corners.
- Pale tints where a flat saturated fill belongs.
- Tracked all-caps labels, arrows on buttons, decorative gradients as filler.
