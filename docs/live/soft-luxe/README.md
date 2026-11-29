A metallic rim catching light. Soft Luxe is quiet, warm, expensive paper with one glint on each edge. Spend the boldness on that one idea and keep everything else disciplined.

## Content fundamentals

- Write in sentence case everywhere: titles, buttons, labels, table headers. Never track or capitalise a label.
- Keep the voice unhurried and plain. "Six orders are on the bench this week." No exclamation marks, no urgency, no emoji.
- Buttons start with a verb and name the action: "Save order", "Cancel order". Never "Yes", "No" or "Submit".
- Never put an arrow or a chevron on a button. The only chevron in the system is the one inside a select.
- Error text says how to fix the problem: "Enter a full email address."
- Status is always a word as well as a colour: "Paid", "Overdue", "Awaiting proof".

## Colour

- Every colour is OKLCH and is generated from one brand hue (default 263). Never hand-pick a hex value; change the hue and regenerate.
- The ground is warm ivory, `env-centre` (L 0.94, chroma 0.026, hue 80), whatever the brand hue is. It is well off white on purpose. Do not use white as a page background.
- Chroma is damped to about 0.7 of standard. `primary` is a muted fill; never raise its chroma to make a button louder.
- `accent` is the brand hue plus 30 degrees. It tints the rim and fills the occasional badge. Do not use it for large areas.
- `success`, `warning` and `danger` sit near hues 145, 75 and 27 and lean slightly toward the brand hue.
- Put text on a fill only with that fill's own token: `on-primary` on `primary-bright`, `primary` and `primary-strong`; `on-primary-soft` on `primary-soft`; `on-accent`, `on-success`, `on-warning`, `on-danger` on theirs. `on-warning` is dark; the others are cream.
- Set body copy in `text` or `text-secondary`. Both hold 4.5:1 on every pane and on the ground. Use `text-muted` on panes only, never on the bare ground.
- For coloured text on a pane use the ink tokens: `primary-ink`, `accent-ink`, `success-ink`, `warning-ink`, `danger-ink`. Never set the fill tokens as text.
- At the AAA setting the same roles are regenerated to 7:1 for body text and 4.5:1 for large text and edges.

## Environment

- Paint the page with a radial vignette from `env-centre` to `env-edge`, darker toward the rim. The two are at least 0.11 L apart in every mode.
- No grid, no texture, no pattern on the ground.
- Leave ground visible between panes: `space-6` or more.

## Surfaces

- Panels, cards and controls are opaque panes. Each runs 0.02 L darker from top to bottom: `panel-fill` to `panel-fill-low`, `card-fill` to `card-fill-low`, `control-fill` to `control-fill-low`. That is the only gradient in the system; do not add decorative ones.
- The edge is a thin accent-tinted rim at alpha 0.5: `rim` on panels (1.5px) and cards (1px), `rim-control` on controls. It is a glint, not a stroke. Never thicken it and never replace it with a solid dark border.
- Each rim catches light twice: `glint` at the top left, `glint-low` at the bottom right.
- The deep soft shadow carries the edge: `shadow-panel` on panels, `shadow-card` on cards, `shadow-control` on controls. Blurs are 24px and 56px at low alpha. Never use a hard or short shadow.
- Pressed controls and the insides of wells and tracks take `shadow-pressed`.
- Corners are round: `radius-panel` for panels and dialogs, `radius-card` for cards, sections and textareas, `radius-sm` for checkboxes and rows, `radius-pill` for every control.
- A title bar is a slightly deeper strip, `titlebar-fill` to `titlebar-fill-low`, with a `titlebar-highlight` line along the top, a `titlebar-edge` hairline beneath and `shadow-titlebar` under it. Its title is never smaller than the body copy.
- Every pane has an edge the eye can trace all the way round, corners included: the rim plus the shadow. Do not clip a pane's shadow with `overflow: hidden` on its parent.

## Typography

- Display and titles are a bookish serif at weight 600: `font-serif` (Georgia, Times New Roman). Use the `display`, `heading-1`, `heading-2`, `heading-3` and `title` styles.
- Body is a quiet sans: `font-sans` (Segoe UI, Helvetica Neue). Use `body-large`, `body`, `label` and `small`.
- The scale ratio is 1.25. Body leading is 1.6. Tracking is 0.005em on everything.
- Numeric readouts use `font-mono` with tabular figures (the `readout` style).
- The fonts are system faces, so the system ships no font files.

## Spacing and layout

- Spacing is airy. Card and panel padding is `space-5` by `space-6`; fields sit `space-5` apart; page sections sit `space-7` apart.
- A label sits above its control with `space-2` between. Never put a label inside the control or to its left.
- Do not build tight, dense layouts. If a screen feels crowded, remove something.

## Mode

- Three modes are designed: light, dark and hybrid. Hybrid is dusk: light text on a mid-tone ground at about L 0.40.
- The default is System, which follows the operating system between light and dark. System never resolves to hybrid.
- Do not invert light to make dark. Use the tokens; each mode has its own values.

## States

- Hover lifts a control 1px and deepens its shadow. Pressed drops it 1px into `shadow-pressed`.
- Focus is always visible: a solid 2px `focus` ring, 3px off the control. It holds 3:1 on every pane and on the ground. Never remove it.
- Disabled goes flat: `surface-3`, no glint, no shadow.
- Selected sits on `primary-soft` with `on-primary-soft`, except the selected segment, which is a three-stop gradient of `primary-bright`, `primary` and `primary-strong` carrying `on-primary`.
- Under `prefers-reduced-motion` every transition is off.

## Iconography

- The system ships no icon set and no logo. Set a product name in plain `font-serif` type.
- The only drawn marks are the Prism glyph (an outlined triangle with two short lines), the select chevron, the checkbox tick and the status dot. Do not add emoji or decorative icons.

## Using the files

- Load `tokens.css`, then `components/bundle.css`, then `components/bundle.js`. The bundle is a classic script with no dependencies; it sets `window.SoftLuxe`.
- Components are plain HTML with `sl-` classes. Each component's README gives the markup.
- Call `SoftLuxe.Prism.restore()` in the document head and `SoftLuxe.Prism.mount()` when the body exists. Every page of a Soft Luxe product carries the Prism control panel.
- `SoftLuxe.init()` wires tabs, segmented controls marked `data-auto`, and slider fills. It runs once on load; call it again for markup added later.
- `SoftLuxe.palette.generate({ mode, mix, hue, contrast, chroma, palette })` returns every colour and shadow for any setting.

## Do not

- Heavy strokes or hard shadows.
- Saturated fills.
- Tight, dense layouts.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler.
