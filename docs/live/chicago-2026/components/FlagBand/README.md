# FlagBand

The Chicago flag drawn from tokens: two `flag-blue` bars and four `accent` six-pointed stars on `surface`, for headers, hero bands and dividers.

**Markup.** A `.c26-flagband` with five children in order: an empty row, `.c26-flagband__bar`, `.c26-flagband__stars` holding four inline star SVGs (the polygon from the Motifs asset `star-red.svg`), `.c26-flagband__bar`, an empty row. Add `role="img"` and `aria-label="Chicago flag"`.

**Variants.** Default keeps the flag's 3:2 proportion. `.c26-flagband--strip` is a fixed 128px band for page tops. `.c26-flagband--night` sets the ground to `surface-inverse`: black in Lakefront (the skyline-at-night look), white in Night Skyline.

**The consumer provides** the width of the container. Rows hold the flag's own ratio: white 1/6, blue 1/6, white 1/3, blue 1/6, white 1/6.

**Do**
- Keep exactly four stars, evenly spaced, centered on the middle row.
- Keep bars `flag-blue` and stars `star-red`, or render everything in one ink (all `black` or all `white`) for one-color use.

**Don't**
- Swap colors (red bars, blue stars), change the star count or spacing, or use a five-pointed or fat six-pointed star. All are listed as incorrect in the CDS guide.
- Put text on the band.
