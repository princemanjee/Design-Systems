Dark Luxury is depth: layers receding into black, trimmed in gold. Spend the boldness on that one idea and keep everything else disciplined. It is one of a family of 16 systems that share only the Prism control panel.

## Using this system

- Load `tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`; the components are on `window.DarkLuxury`.
- Mount `DarkLuxury.Prism` once on every page. It restores a saved theme from localStorage the moment the bundle loads, before first paint.
- Never hard-code a colour. Every value is a custom property generated from the brand hue; Prism rewrites them all on `:root`.
- There is one theme, `dark`. Do not build a light variant: a light dark-luxury is a different style wearing this one's name.

## Colour

Everything is derived in OKLCH from one brand hue (default 263). Changing the hue recolours the whole system and it stays unmistakably Dark Luxury.

- **Ground.** `bg` is L 0.14, C 0.022, at a hue 40 degrees warmer than the brand hue (stepped toward the warm side along the short arc; 263 gives 303). `surface`, `surface-raised` and `surface-sunken` are one step above, two steps above and one step below it. Surfaces are never bright or saturated.
- **Gold trim.** `accent` (also `border-strong`) is the accent hue (brand hue plus the mixing offset) pulled 95% of the way to hue 85, at L 0.70 and C 0.12. Across every brand hue, swatch and palette it stays between hue 76 and 94: gold, never green or blue. Gold is a line: rims, outlines, rules, the filled part of a slider. It never fills a surface, a button or a badge.
- **Primary.** A deep jewel of the brand hue, chroma damped to 0.8 of standard, for the one primary action per view, always inside a gold rim, with `on-primary` text.
- **Semantic.** `success`, `warning` and `danger` sit near hues 145, 75 and 27, leaning 12% toward the brand hue. They are line and text colours here (each meets body contrast as text); `*-soft` tints carry badges and toasts. A status always has a word, never colour alone.
- **Contrast.** AA: body text 4.5:1, large text and interface edges 3:1. AAA raises these to 7:1 and 4.5:1. The engine solves every text and edge pair against every ground and surface; it was checked across all hues in 15-degree steps, all three mixing models, every swatch and palette, at both levels, with no failures.
- At L 0.14 the ground can hold its full 0.022 chroma at every hue. Values are gamut-mapped into sRGB, never clipped.

## Environment

The page background is a vignette (`environment-vignette`) falling from `vignette-inner` through `bg` to near-black `vignette-outer`: 0.13 L of travel, fixed to the viewport so it reaches the edges. Over it lies one `measure-line` hairline every 48px (`environment-measure`), horizontal only: a measure, not graph paper. `bundle.css` paints both on the `html` element.

## Surfaces and material

- **Panels** (`cm-panel`): opaque `material-panel-fill`, a 1px gold rim (`material-panel-edge`), a 1px lighter `inner-line` (L 0.55) just inside it, and `shadow-panel`: three layered drops at alpha 0.5, 0.45 and 0.4 (no shadow above 0.6) plus the lacquer gloss, `inset 0 20px 30px -20px` white at 8%.
- **Title bars**: `material-titlebar-fill`, a `border` underline, and the same gloss.
- **Cards**: a hairline. `material-card-fill` with the dim gold `border`, `shadow-card`, a fainter gloss.
- **Controls**: gold-line ghosts, outline and no fill (`material-control-edge`). Hover adds the `surface` fill and the inner line; pressed sinks to `surface-sunken`.
- **Corners** are soft and small: `radius-sm` 3px on controls, `radius-md` 5px on cards and fields, `radius-lg` 8px on panels. Only the Prism trigger, the swatch chips, radios and the slider thumb are round.
- Every panel, card and control has an edge the eye can trace all the way round, corners included.

## Type

- Display: a high-contrast Didone (`--font-display`: Didot, Bodoni MT, Georgia) at weight 400 for every heading. Body: Gill Sans (`--font-sans`: Gill Sans MT, Calibri). Readouts: `--font-mono` with tabular figures.
- Scale ratio 1.333 from 16px: 12, 16, 21.33, 28.43, 37.9, 50.52, 67.34. Body leading 1.6.
- Tracking (0.06em) belongs to the main title only (`type-title`), once per page. Labels are sentence case and never tracked.
- No font files ship with the system: these are system faces, so the stacks fall back in order.

## Content

Quiet, assured, brief. Sentence case everywhere. Verb-first button labels ("Reserve a suite", "Release suite"). No exclamation marks, no emoji.

## States and focus

Every interactive component is designed at rest, hover, pressed, focus, disabled and selected; the component pages show all six. Focus is always a visible 2px `focus` ring with a 3px offset, brand-hued so it can never be mistaken for the gold trim. Under `prefers-reduced-motion` every transition and animation is off.

## Do not

- A light mode.
- Gold as a fill, or a trim that turns green or blue with the brand hue.
- Bright saturated surfaces.
- Tracked all-caps labels, arrows on buttons, or decorative gradients used as filler. The only gradients are the vignette, the selected segment's three-stop primary and the Prism hue track.

## Iconography

The system ships no icon set and no logo: brand names are set in the display face. Its only marks are the Prism glyph (an outlined triangle with two short lines, the lower fainter), the small gold-rimmed lozenge used as a brand bead and toast tone, and the fine gold chevron in selects.
