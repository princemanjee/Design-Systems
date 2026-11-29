Cyberpunk is the neon rim and its glow, on a night that makes neon possible. Spend the boldness on that one idea and keep everything else disciplined. It is one of a family of 16 systems that share only the Prism control panel.

## Using this system

- Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`; the components are on `window.Cyberpunk`.
- Mount `Cyberpunk.Prism` once on every page. It restores a saved theme from localStorage the moment the bundle loads, before first paint.
- Never hard-code a colour. Every value is a custom property generated from the brand hue; Prism rewrites them all on `:root`.
- There is one theme, `dark`. There is no light mode.

## Colour

Everything is derived in OKLCH from one brand hue (default 263). Changing the hue recolours the whole system and it stays unmistakably Cyberpunk.

- **Night.** `bg` is L 0.12 at a hue 40 degrees cooler than the brand hue (stepped away from the warm pole at 55, toward blue; 263 gives 223). Chroma is asked at 0.032 and mapped into sRGB, which holds less at some hues (0.024 at 223). `surface`, `surface-raised` and `surface-sunken` sit one step above, two above and one below.
- **Neon.** `primary` is the brand hue at about 1.8 times standard chroma. Because sRGB holds different chroma at different lightness, the engine picks, per hue, the lightness that carries the most chroma while still meeting body contrast as text on every ground and carrying `on-primary` ink. Blue lands near L 0.61 C 0.21; lime near L 0.91 C 0.25.
- **Accent.** `accent` is the brand hue plus the mixing offset, solved the same way. The default mixing model here is Split-comp, so the accent sits at +150 (263 gives a neon orange at 53).
- **Semantic.** `success`, `warning` and `danger` sit near hues 145, 75 and 27, leaning 12% toward the brand hue, solved as neon text and lines with `*-soft` tints for badges.
- **Contrast.** AA: body text 4.5:1, large text and interface edges 3:1; AAA raises these to 7:1 and 4.5:1. Checked across every hue in 15-degree steps, all three mixing models, every swatch and palette, at both levels: no failures.

## Environment

Painted on `html`, fixed to the viewport:

- a neon horizon (`environment-horizon`): a linear gradient from `horizon-primary` at the floor to `horizon-accent`, fading out at 25% of the height, so the page is lit from its own floor;
- rules in the primary at 10% (`rule-line`) every 32px, both directions;
- a 2px scanline at 5% (`scanline`).

## Material

- **Neon is rare.** Glow belongs to panels and to controls on hover, nothing else. If every edge glows, none of them is neon.
- **Panels** (`cm-panel`): opaque `surface`, one step lighter than the ground, a 1px `primary` edge and `shadow-panel`: `0 0 14px` primary at 55% and `0 0 32px` accent at 25%. Title bars carry a 2px neon underline.
- **Cards and sections** carry a plain 2px `card-line` (the accent) and no light. `shadow-card` is none.
- **Controls** are neon text on dark: `primary` text on `bg` inside a 2px `primary` edge, glowing (`shadow-control-hover`) only on hover. The primary button is the one neon fill.
- **Metal.** Toned tags, selected buttons, selected cards and the danger button hover wear a metallic finish (`metal-*` with `metal-sheen`) instead of a flat tint: a brushed sheen derived from each tone, so the warm tones read as copper and bronze. The engine solves the sheen's brightest band so the text on it still meets body contrast. Tables, rows and navigation stay flat.
- **Corners are sharp** (`radius-sharp`, 0) and **borders thick** (`border-thick`, 2px). The 1px panel edge is the one thin line, because its glow gives it weight. Only the Prism trigger, the swatch chips and radios are round.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.

## Type

- Display: a squared industrial face (`--font-display`: Bahnschrift, Eurostile, Arial Narrow) at weight 700 with 0.02em tracking, for headings only, in sentence case. Body: a console face (`--font-sans`: Consolas, Lucida Console).
- Scale ratio 1.25 from 16px: 12.8, 16, 20, 25, 31.25, 39.06, 48.83, 61.04. Body leading 1.35.
- `shadow-text-neon` may light the single hero headline on a panel. Nowhere else.
- No font files ship with the system: these are system faces and the stacks fall back in order.

## Content

Terse, operational, present tense, like a console. Sentence case. Verb-first buttons ("Dispatch", "Abort run"). Lowercase handles are fine ("vanta-7"). No exclamation marks, no emoji.

## States and focus

Every interactive component is designed at rest, hover, pressed, focus, disabled and selected; the component pages show all six. Focus is a 2px near-white `focus` ring offset 3px over the ground, distinct from any neon edge. Under `prefers-reduced-motion` every transition and animation is off.

## Do not

- Glow on everything.
- A light mode.
- Rounded, friendly shapes.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. The only gradients are the horizon, the rules and scanline, the metal finishes, the selected segment's three-stop primary, and the Prism hue track.

## Iconography

No icon set and no logo ship with the system: brand names are set in the display face beside a small neon square. Its only marks are the Prism glyph, that square, the square tone marks in toasts and badges, and the small neon chevron in selects.
