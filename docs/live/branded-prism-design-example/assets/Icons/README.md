The site has no icon library. These six glyphs are the inline SVGs its components draw, lifted out as files with their exact paths and stroke widths.

All are single-ink line drawings stroked with `currentColor`. Inside `<img>` that renders black, so inline the SVG markup when the icon must follow text color (the components do), and give it `color: var(--color-fg-primary)` or the surrounding text token.

- `chevron-mark.svg`: the brand chevron inside `BrandMark` (stroke 10, round caps). Only ever inside the orb.
- `caret-down.svg`: dropdown caret for `Nav` triggers and `GlassSelect`.
- `arrow-right.svg`: "Read case study" arrow on `CaseStudyCard`.
- `arrow-right-small.svg`: footer "Start a conversation" arrow.
- `prism.svg`: the Prism panel trigger (triangle with two fading bars).
- `close.svg`: lightbox close X.

Do not use emoji as icons. The check mark in `.tech-tag--accent` is a text glyph (✓), not an icon file.
