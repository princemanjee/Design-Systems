Chicago 2026 is a civic theme built on the colors, typefaces and flag symbolism of the Chicago Design System (CDS) style guide, revised 2023. It adds two themes, a type scale, semantic tokens and a small component set. It is an independent theme, not an official City of Chicago identity: it carries no City logo lockup and no municipal seal, and nothing built with it should claim to be issued by the City.

## Principles

- **Square and flat, like the flag.** Every corner is `radius-0`. Depth comes from borders and bands, not shadows.
- **The flag is the grid.** Layouts stack in horizontal bands (white, blue, white, blue, white) the way the flag does.
- **One red star does the work.** `star-red` is a mark, not a paint bucket. Use it for stars, the heading rule and danger, and little else.
- **Plain language first.** Residents come to do a task. Lead with the verb.

## Content fundamentals

- Write to the resident as "you"; write for the City as "we" only when a real department is speaking.
- Sentence case for body copy, buttons inside sentences, alerts and form labels. UPPERCASE only for Big Shoulders headings, eyebrows and button labels (set by CSS, typed in sentence case).
- Lead with the action: "Pay a water bill", "Report a pothole", "Check status".
- Spell out department names; avoid acronyms on first use ("Chicago Department of Public Health", not "CDPH").
- Use numerals for numbers, dates and times ("5 p.m.", "January 5").
- No emoji. No exclamation marks in service copy.

## Color

Two themes share one palette.

- **Lakefront** (`light`): `surface` white, `ink` black, `surface-subtle` Lake Michigan.
- **Night Skyline** (`dark`): `surface` black, `ink` white, `surface-subtle` cool dark navy, taken from the skyline-at-night flag art.

Rules:

- Palette tokens (`flag-blue`, `star-red`, `bahama-blue`, ...) are the exact CDS values. Use them directly only in illustration, charts and the flag. In UI, use the semantic tokens (`surface`, `ink`, `link`, `primary`, `focus`, `success`, ...), which switch per theme.
- `flag-blue` is never text on a light ground (2.3:1). Use `link` for blue text.
- `star-red` as text only on `surface` in Lakefront (4.85:1). In Night Skyline red text is `accent-text` (Red Light).
- Primary actions are `primary` (Flag Blue) with an `on-primary` (black) label, in both themes.
- Status: `info`, `success`, `warning`, `danger-text` for icons and text; `*-bg` for alert grounds, with `ink` text on them. Status always has a word or icon too.
- Tertiary golds and greens are for status and charts, not decoration.

| Pair | Lakefront | Night Skyline |
| --- | --- | --- |
| `ink` on `surface` | 21:1 | 21:1 |
| `ink-muted` on `surface` | 8.5:1 | 10.0:1 |
| `link` on `surface` | 7.4:1 | 9.1:1 |
| `on-primary` on `primary` | 9.1:1 | 9.1:1 |
| `focus` on `surface` | 7.4:1 | 12:1 |
| `border-control` on `surface` | 6.2:1 | 9.7:1 |

## Typography

- **Big Shoulders Display** (`display`): `display-xl`, `display-lg`. Heroes, banners, signage. Uppercase, weight 800.
- **Big Shoulders Text** (`heading`): `heading-1` to `heading-3`. Page, section and card titles.
- **Roboto** (`body`): `body-lg`, `body`, `label`, `caption`, `eyebrow`. Everything people read to complete a task.
- **Lora** (`serif`): `serif-body` for reports, letters and long reading.

All four load from Google Fonts (`components/bundle.css` imports them). Never set the City's name or a heading in an italic, a script or a serif display face; the CDS guide lists those as incorrect.

## The star and the flag

- The Chicago star has **six long, sharp points**. The motif in `assets/Motifs/star-red.svg` has an inner-to-outer radius of 0.37, measured from the supplied CDS star art. Never use a five-pointed star or a fat six-pointed star.
- The flag (see `FlagBand` and `assets/Motifs/flag.svg`): white 1/6, blue 1/6, white 1/3, blue 1/6, white 1/6, with four evenly spaced red stars. Never recolor the bars red or the stars blue, and never respace the stars.
- What it means, for copy and storytelling: the two blue bars are the Chicago River and its two branches; the center white bar is the West Side; the outer white stripes are the North and South Sides. The four stars stand for Fort Dearborn, the Great Chicago Fire of 1871, the World's Columbian Exposition of 1893 and the Century of Progress Exposition of 1933.

## Logos and the seal

- This system ships no logo. Official City lockups (the Flag Blue rectangle, star and CHICAGO wordmark, with or without the Mayor's name) come only from the City's 2FM asset library and need City approval. Do not rebuild them from these tokens.
- The municipal seal is reserved for official correspondence and legal notices. Do not use it in work built with this theme, and never next to a logo mark.
- Products made with this theme set their own name in `heading-1` or `display-lg` type.

## Layout and spacing

- 4px base. Stack gaps `space-4`; card padding `space-6`; between sections `space-12`; hero padding `space-16`.
- Bands run full width. Content inside sits in a 12-column grid, max 1200px, `space-6` gutters.
- Clear space around the star motif equals the star's height.
- Borders: `border-hairline` for edges, `border-rule` for the red heading rule and the blue card top, `border-focus` for focus.
- Shadows: none, except `shadow-raised` on menus and popovers in Lakefront.

## Iconography

- CDS uses thin gray line icons, often with a small badge such as $ or a check at the lower right. The official SVG set lives in the City's 2FM library and is not included here.
- Until it is added, the Alert icons are simple 24px line icons drawn for this system (2px stroke, `currentColor`). They are stand-ins, not CDS icons.
- Icons take the color of their text (`ink`, `ink-muted` or a status token). No emoji, no filled multicolor icons.

## Imagery

- Favor the city at night: the lit skyline over the lake, with the flag bands laid over it. Mirrored skyline silhouettes in `flag-blue` on `black` are on theme.
- Use only photography and illustration you have rights to. Never use watermarked stock previews.
- Do not overlay text on busy photos; put text on a `surface` or `surface-inverse` band instead.

## Accessibility

- Text meets 4.5:1 on its named grounds in both themes (3:1 at 24px and up); control borders, focus rings and icons meet 3:1. The figures are in each token's usage note.
- Touch targets are at least 44px tall.
- Focus is always visible: 2px `focus` outline, 2px offset.
- Success and danger differ in hue more than lightness, so every status carries a word or icon.
