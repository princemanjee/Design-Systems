Soft blobs, uneven rounding and paper fibre. Organic is made of shapes that look grown or cut by hand, never ruled. Spend the boldness on that one idea and keep everything else disciplined.

## Content fundamentals

- Write in sentence case everywhere: titles, buttons, labels, table headers. Never track or capitalise a label.
- Keep the voice plain and unhurried, like a note left on a potting bench. "Six orders are on the potting bench this week." No exclamation marks, no urgency, no emoji.
- Buttons start with a verb and name the action: "Save order", "Cancel order". Never "Yes", "No" or "Submit".
- Never put an arrow or a chevron on a button. The only chevron in the system is the one inside a select.
- Error text says how to fix the problem: "Enter a full email address."
- Status is always a word as well as a colour: "Paid", "Overdue", "Frost check".

## Colour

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

## Environment

- Paint the page with `env-ground`, then two or three very large soft blobs: `env-blob-1` and `env-blob-3` in the soft primary, `env-blob-2` in the accent. Each is a radial gradient that fades to nothing by its own falloff.
- Never put a blur filter on the ground or the blobs. It would blur the paper fibre away with it.
- Lay fibrous paper grain over the ground at alpha 0.5, in `grain-ink`. Panes carry a lighter fibre of their own.
- Generate the texture in place: an inline SVG `feTurbulence`, used as a mask. Never fetch a texture image.
- Leave ground visible between panes: `space-6` or more.

## Surfaces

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

## Typography

- One old-style serif does everything: `font-serif` (Palatino Linotype, Book Antiqua, Georgia).
- Display and titles are weight 400, set italic, so they read as written rather than set: `display`, `heading-1`, `heading-2`, `heading-3`, `title`. This is the only italic display in the family; do not make it bold or upright.
- Body is upright at weight 400: `body-large`, `body`, `small`. Labels and buttons are upright bold: `label`.
- The scale ratio is 1.25. Body leading is 1.6.
- Numeric readouts use `font-mono` with tabular figures (the `readout` style).
- The fonts are system faces, so the system ships no font files.

## Spacing and layout

- Card and panel padding is `space-5` by `space-6`; fields sit `space-5` apart; page sections sit `space-7` apart.
- A label sits above its control with `space-2` between. Never put a label inside the control or to its left.
- Let panes sit a little apart and unaligned rather than locked to a tight grid.

## Mode

- Three modes are designed: light, dark and hybrid. Hybrid is dusk: light text on a mid-tone ground at about L 0.40.
- The ground stays warm in every mode. The dark ground is a deep bark brown, not a cool charcoal.
- The default is System, which follows the operating system between light and dark. System never resolves to hybrid.

## States

- Hover lifts a control 1px and deepens its shadow. Pressed drops it 1px into `shadow-pressed`.
- Focus is always visible: a solid 2px `focus` ring, 3px off the control. It holds 3:1 on every pane, on the ground and over the blobs. Never remove it.
- Disabled goes flat: `surface-3`, no glow, no shadow.
- Selected sits on `primary-soft` with `on-primary-soft`, except the selected segment, which is a three-stop gradient of `primary-bright`, `primary` and `primary-strong` carrying `on-primary`.
- Under `prefers-reduced-motion` every transition is off.

## Iconography

- The system ships no icon set and no logo. Set a product name in plain italic `font-serif` type.
- The only drawn marks are the Prism glyph (an outlined triangle with two short lines), the select chevron, the checkbox tick, the status dot and the wavy divider. Do not add emoji or decorative icons.

## Using the files

- Load `tokens.css`, then `components/bundle.css`, then `components/bundle.js`. The bundle is a classic script with no dependencies; it sets `window.Organic`.
- Components are plain HTML with `og-` classes. Each component's README gives the markup.
- Call `Organic.Prism.restore()` in the document head and `Organic.Prism.mount()` when the body exists. Every page of an Organic product carries the Prism control panel.
- `Organic.init()` wires tabs, segmented controls marked `data-auto`, and slider fills. It runs once on load; call it again for markup added later.
- `Organic.palette.generate({ mode, mix, hue, contrast, chroma, palette })` returns every colour and shadow for any setting. In this system the Analogous mixing model places the accent 60 degrees from the brand hue.

## Do not

- Perfect rectangles and identical corners.
- Straight hairline rules.
- Flat untextured surfaces, or a cool ground.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler.
