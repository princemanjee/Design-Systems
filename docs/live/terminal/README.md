Phosphor and scanlines. One colour of light at three brightnesses on one black. Spend the boldness on that one idea and keep everything else disciplined.

This system is one of a family of sixteen that share a single control surface, the Prism control panel, and nothing else. Its palette logic, materials and type are its own.

## Content fundamentals

- Write like a good command-line tool: short, exact, lowercase identifiers as they are typed (`api-gateway`, `eu-west-2`), sentence case for everything else.
- Lead with the fact, then the number: "worker-queue returned 503 on 3 of 6 pods."
- Units are spaced and abbreviated: `142 ms`, `40 s`, `99.98%`.
- No exclamation marks, no emoji, no tracked all-caps labels.

## Colour

- Every colour is OKLCH and derived from one brand hue (default 263). Nothing is a hand-picked hex value. Changing the hue in Prism regenerates every role.
- Always dark. Set every page on `background` (L 0.10, chroma 0.03 of the hue).
- Text is phosphor at three brightnesses: `text` (about L 0.85) for body, `text-secondary` (about 0.66) for labels and descriptions, `text-muted` (about 0.59) for help and metadata. Never grey. All three hold 4.5:1 on `background`, `surface-1` and `surface-2` (7:1 at AAA).
- `primary-strong` is the brightest phosphor: headings and emphasised values. Hierarchy is brightness, never weight.
- `accent` equals the phosphor by default. A second hue enters only when someone picks a mixing model in Prism.
- Inverted fills (focus, selected, title bars) are `primary` with `on-primary` black text.
- Status colours sit near fixed hues (success 145, warning 75, danger 27) and lean up to 12 degrees toward the brand hue. They are text and outline colours, the same as the phosphor.
- Gamut note: for blue and violet hues the sRGB gamut cannot hold chroma 0.14 at L 0.85, so `text` and `primary-strong` carry the most chroma that fits (about 0.07 at hue 263). Green, cyan and amber hues reach the full 0.14 to 0.22.
- Contrast: body text 4.5:1, large text and interface edges 3:1 (AA). The AAA setting in Prism raises these to 7:1 and 4.5:1. At AAA the three text brightnesses compress toward each other; that is the cost of the higher ratio.

## Environment

- The page is near-black with scanlines: `env-line`, the phosphor at 8% alpha, 1px every 3px.
- Phosphor dots (`env-dot`) sit on the 24px layout pitch (`space-6`). No lines on the grid, no bloom, no glow.
- `bundle.css` paints this on `body`; panels are transparent so it runs through them.

## Surfaces and materials

- Panel: the background itself inside a 1px `panel-edge` (bright phosphor). No fill, no shadow, `radius-0`. Its title bar is the one inverted strip: `titlebar-fill` with `titlebar-text`.
- Card: a 1px dashed `card-edge`, no fill. Hover tints with `card-highlight`.
- Control: a 1px `control-edge` outline at rest. On focus and when selected it inverts: phosphor fill, black text.
- Every panel, card and control has an edge the eye can trace all the way round, corners included. Ghost buttons and unselected tabs use a dotted edge rather than none.
- Shadow tokens are all `none`.

## Type

- `--font-mono` (Cascadia Mono, Consolas, Courier New). One monospace everywhere, no exceptions. Weight 400 throughout. Leading 1.2, the height of a character cell. Scale ratio 1.2 from 15px: `small` 12.5, `body` 15, `lead` 18, `h3` 21.6, `h2` 25.92, `h1` 31.1, `display` 37.32.
- Apply a style with its class (`.h3`, `.body`, `.small`), compiled from tokens.json.
- These are system faces; no font files ship. Cascadia Mono comes with Windows Terminal and Windows 11; Consolas and Courier New cover the rest.

## States and focus

- Every control has rest, hover, pressed, focus, disabled and selected. The previews show each one by class (`is-hover`, `is-pressed`, `is-focus`, `is-disabled`, `is-selected`); in real use the pseudo-classes and ARIA attributes (`:hover`, `:active`, `:focus-visible`, `disabled`, `aria-selected`, `aria-pressed`, `aria-current`) drive the same rules.
- Focus is always visible: a 2px solid `focus` outline at 2px offset, plus the inversion.
- Motion is limited to the Prism panel opening and the switch thumb. Under `prefers-reduced-motion` every transition is off.

## Components

All components are CSS classes in `components/bundle.css`, prefixed `t-`. Load `tokens.css`, `bundle.css` and `bundle.js`, then write the markup each component's guidelines describe. `bundle.js` adds `window.Terminal` with the Prism controller and the palette engine; it needs no framework.

Button, TextInput, Textarea, Select, Checkbox, Radio, Switch, Slider, SegmentedControl, Tabs, Card, Panel, Section, NavigationBar, ListRow, Badge, Tooltip, Dialog, Toast and Table each have a card with every state. The Showcase page assembles the tokens, every component and a composed screen.

## Prism control panel

- Every page carries it. Call `window.Terminal.Prism.mount()` once after the body exists; pass `{ open: true }` to open it immediately.
- It regenerates the full palette from four axes (mode, mixing model, hue, contrast), sets the roles as custom properties on the root element and saves the state to `localStorage` under `prism:terminal`. `bundle.js` restores the saved state as it loads, before first paint.
- Defaults for Terminal: mode Dark (the only mode; the other segments are disabled), mixing model Analogous, hue 263, contrast AA. The Analogous segment shows as the default, but the accent stays the phosphor until someone picks a mixing model.
- A swatch sets the hue and chroma level within this style's own range. A palette applies its fixed brand and accent hues and dims Hue and Mixing model to 40% until a swatch or Reset brings them back.
- The panel body and segment tracks take `radius-0`. The trigger and the chips stay round in every style.
- Two parts of the family contract ask for things this style otherwise rules out: the selected segment is a three-stop gradient of the brand hue with white text, and palette chips are 135 degree gradients. Both stay inside the panel. The gradient stops (`segment-bright`, `segment`, `segment-deep`) are generated dark enough for white text to hold 4.5:1 (7:1 at AAA).

## Iconography

- No icon set. Text carries meaning: words, numbers and the native select indicator.
- The one glyph is the Prism mark: an outlined triangle with two short horizontal lines inside, the lower one fainter. It is inline SVG in `bundle.js` and takes `currentColor`.
- No emoji, no decorative arrows.

## Do not

- Grey text, bold weights, a second typeface.
- Shadows, rounded corners, gradients (the two Prism exceptions above aside).
- A light mode. A terminal on a white page is a text editor.
- Tracked all-caps labels, arrows on buttons, decorative gradients as filler.
