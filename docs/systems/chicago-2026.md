# Chicago 2026

> A civic theme built on the colours, typefaces and flag symbolism of the Chicago Design System style guide.

**[Download Chicago 2026.zip](https://github.com/princemanjee/Design-Systems/raw/main/Chicago%202026.zip)** (82 KB) · [Open in the explorer](https://princemanjee.github.io/Design-Systems/#chicago-2026) · [All design systems](../README.md)

![Chicago 2026 cover](../previews/chicago-2026.png)

Chicago 2026 is a civic theme built on the colors, typefaces and flag symbolism of the Chicago Design System (CDS) style guide, revised 2023. It adds two themes, a type scale, semantic tokens and a small component set. It is an independent theme, not an official City of Chicago identity: it carries no City logo lockup and no municipal seal, and nothing built with it should claim to be issued by the City.

## At a glance

| | |
|---|---|
| Folder in the zip | `Chicago 2026/` |
| Themes | Lakefront, Night Skyline |
| Components | 7 |
| Runtime | CSS only |
| Colour tokens | 60 |
| Type families | `display`, `heading`, `body`, `serif` |
| Assets | Motifs |

## How to use it

1. Download [`Chicago 2026.zip`](https://github.com/princemanjee/Design-Systems/raw/main/Chicago%202026.zip) and unzip it next to your page.
2. Load the tokens, then the component styles:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
```

3. The components are plain CSS classes; copy the markup from each `components/<Name>/preview.html` and read the props and states in `api/components/<Name>.md`.
4. Every value is a CSS custom property from `tokens.css` (`tokens.json` holds the same values with usage notes). Never hard-code a colour.
5. Bundled assets: `assets/Motifs/`.

## Palette

Values as shipped in `tokens.json` (references resolved).

| Token | Lakefront | Night Skyline | Use |
|---|---|---|---|
| `black` | `#000000` | `#000000` | CDS primary Black (PMS Black). Ink in Lakefront; the ground of Night Skyline. |
| `star-red` | `#E4002B` | `#E4002B` | CDS Star Red (PMS 185). The six-pointed star and danger fills only. Text use: 4.85:1 on white, fails 4.5:1 on black (4.33:1), so in Night Skyline use it for stars and large marks, never small text. |
| `flag-blue` | `#41B6E6` | `#41B6E6` | CDS Flag Blue (PMS 298). Flag bars, the primary button fill, wide bands. Never as text on white (2.3:1); black text on it reads 9.1:1. |
| `white` | `#FFFFFF` | `#FFFFFF` | CDS White. Ground of Lakefront; ink in Night Skyline. |
| `bahama-blue` | `#005899` | `#005899` | CDS secondary blue. Links, focus ring and info text in Lakefront (7.4:1 on white, 6.4:1 on lake-michigan). |
| `malibu` | `#0075BB` | `#0075BB` | CDS secondary blue. Hover state of bahama-blue links; text on white only (4.9:1), fails on lake-michigan. |
| `lochmara` | `#0092D1` | `#0092D1` | CDS secondary blue. Charts and illustration fills only; not a text color on white (3.5:1); black text on it reads 6.0:1. |
| `cornflower` | `#A4D5EE` | `#A4D5EE` | CDS secondary blue. Selected rows, chart fills, tint behind black text (13.3:1). |
| `lake-michigan` | `#E1F3F8` | `#E1F3F8` | CDS secondary blue. Subtle section ground in Lakefront. |
| `gray-dark` | `#4D4D4D` | `#4D4D4D` | CDS gray. Muted text in Lakefront (8.5:1 on white). |
| `gray-light` | `#B3B3B3` | `#B3B3B3` | CDS gray. Muted text in Night Skyline (10.0:1 on black). |
| `gray-lighter` | `#D9D9D9` | `#D9D9D9` | CDS gray. Decorative hairlines in Lakefront. |
| `gray-lightest` | `#F1F1F1` | `#F1F1F1` | CDS gray. Disabled fills, table stripes in Lakefront. |
| `red-darkest` | `#981B1E` | `#981B1E` | CDS tertiary red. Danger text and icons in Lakefront (8.4:1 on white, 6.4:1 on red-lightest). |
| `red-dark` | `#CC393E` | `#CC393E` | CDS tertiary red. Danger hover fill. |
| `red-light` | `#E59393` | `#E59393` | CDS tertiary red. Danger and accent text in Night Skyline (8.9:1 on black). |
| `red-lightest` | `#FBD9DF` | `#FBD9DF` | CDS tertiary red. Danger alert ground in Lakefront. |
| `gold` | `#FDB81E` | `#FDB81E` | CDS tertiary gold. Warning marks, and the focus ring in Night Skyline (12:1 on black). |
| `gold-light` | `#F9C642` | `#F9C642` | CDS tertiary gold. Chart fills. |
| `gold-lighter` | `#FAD980` | `#FAD980` | CDS tertiary gold. Chart fills, highlight behind black text. |
| `gold-lightest` | `#FFF1D2` | `#FFF1D2` | CDS tertiary gold. Warning alert ground in Lakefront. |
| `green` | `#2E8540` | `#2E8540` | CDS tertiary green. Success text and icons in Lakefront (4.6:1 on white only; 4.1:1 on green-lightest, so success text inside a green alert uses ink). |
| `green-light` | `#4AA564` | `#4AA564` | CDS tertiary green. Success text and icons in Night Skyline (6.9:1 on black). |
| `green-lighter` | `#94BFA2` | `#94BFA2` | CDS tertiary green. Chart fills. |
| `green-lightest` | `#E7F4E4` | `#E7F4E4` | CDS tertiary green. Success alert ground in Lakefront. |
| `bkgd-gray-dark` | `#323A45` | `#323A45` | CDS background. Raised surfaces (cards, inputs) in Night Skyline. |
| `bkgd-gray` | `#5B616B` | `#5B616B` | CDS background. Control borders in Lakefront (6.2:1 on white). |
| `bkgd-gray-light` | `#AEB0B5` | `#AEB0B5` | CDS background. Control borders in Night Skyline (9.7:1 on black, 5.3:1 on bkgd-gray-dark). |
| `bkgd-gray-lighter` | `#D6D7D9` | `#D6D7D9` | CDS background. Neutral panels in Lakefront. |
| `bkgd-gray-warm-dark` | `#494440` | `#494440` | CDS background. Warm dark panels; white text 9.6:1. |
| `bkgd-gray-warm-light` | `#E4E2E0` | `#E4E2E0` | CDS background. Warm light panels. |
| `bkgd-gray-cool-dark` | `#112E51` | `#112E51` | CDS background (name truncated in the guide; read as cool-dark). Subtle section ground in Night Skyline, the lake at night. |
| `bkgd-gray-cool-light` | `#DCE4EF` | `#DCE4EF` | CDS background (name truncated in the guide; read as cool-light). Cool light panels. |
| `surface` | `#FFFFFF` | `#000000` | Page ground. Lakefront is white; Night Skyline is black, as in the skyline-at-night flag art. |
| `surface-subtle` | `#E1F3F8` | `#112E51` | Alternate section ground and the cover tint. |
| `surface-raised` | `#FFFFFF` | `#323A45` | Cards, inputs, menus. In Lakefront it is set apart by border, not shade. |
| `surface-inverse` | `#000000` | `#FFFFFF` | Reversed bands (the night band in Lakefront, a daylight band in Night Skyline). |
| `ink` | `#000000` | `#FFFFFF` | Body and heading text on surface, surface-subtle and surface-raised (21:1, 18.4:1, 21:1 Lakefront; 21:1, 13.7:1, 11.5:1 Night Skyline). |
| `ink-muted` | `#4D4D4D` | `#B3B3B3` | Secondary text and captions on surface, surface-subtle, surface-raised (at least 5.4:1 in both themes). |
| `ink-inverse` | `#FFFFFF` | `#000000` | Text on surface-inverse. |
| `link` | `#005899` | `#41B6E6` | Links and text buttons on every surface (at least 4.9:1 in both themes). |
| `link-hover` | `#0075BB` | `#A4D5EE` | Link hover, on surface only. |
| `accent` | `#E4002B` | `#E4002B` | The star, the heading rule, active indicators. A mark, not a text color in Night Skyline. |
| `accent-text` | `#E4002B` | `#E59393` | Red text such as a kicker, on surface only (4.85:1 Lakefront, 8.9:1 Night Skyline; 4.2:1 on lake-michigan, so not on surface-subtle). |
| `primary` | `#41B6E6` | `#41B6E6` | Primary button fill. Its edge against white is 2.3:1, so its label (on-primary) carries it; never use it as a lone outline. |
| `on-primary` | `#000000` | `#000000` | Label on primary (9.1:1). |
| `primary-hover` | `#0092D1` | `#A4D5EE` | Primary button hover fill; black label stays above 6:1. |
| `danger` | `#E4002B` | `#E4002B` | Destructive button fill. |
| `on-danger` | `#FFFFFF` | `#FFFFFF` | Label on danger (4.85:1). |
| `border` | `#D9D9D9` | `#5B616B` | Decorative dividers and card edges. Not for controls. |
| `border-control` | `#5B616B` | `#AEB0B5` | Input and checkbox borders (6.2:1 Lakefront, 9.7:1 Night Skyline on surface). |
| `focus` | `#005899` | `#FDB81E` | 2px solid focus ring, offset 2px (at least 6:1 on every surface in its theme). |
| `success` | `#2E8540` | `#4AA564` | Success icon and text on surface. |
| `success-bg` | `#E7F4E4` | `#323A45` | Success alert ground; text on it is ink. |
| `warning` | `#494440` | `#FDB81E` | Warning icon and text on surface (gold fails on white, so Lakefront uses warm dark). |
| `warning-bg` | `#FFF1D2` | `#323A45` | Warning alert ground; text on it is ink. Warning mark color: gold. |
| `danger-text` | `#981B1E` | `#E59393` | Error messages and danger icons on surface and danger-bg. |
| `danger-bg` | `#FBD9DF` | `#323A45` | Danger alert ground; text on it is ink. |
| `info` | `#005899` | `#41B6E6` | Info icon and text on surface. |
| `info-bg` | `#E1F3F8` | `#112E51` | Info alert ground; text on it is ink. |

## Typography

| Family | Stack |
|---|---|
| `display` | "Big Shoulders Display", "Arial Narrow", sans-serif |
| `heading` | "Big Shoulders Text", "Arial Narrow", sans-serif |
| `body` | Roboto, system-ui, sans-serif |
| `serif` | Lora, Georgia, serif |

| Style | Size / leading | Weight | Family | Use |
|---|---|---|---|---|
| `display-xl` | 96px / 0.92 | 800 |  | Hero headline, banners, signage. Uppercase. One per view. |
| `display-lg` | 64px / 0.95 | 800 |  | Section openers and poster titles. |
| `heading-1` | 40px / 1.05 | 700 |  | Page title. Followed by the accent rule (SectionHeading). |
| `heading-2` | 28px / 1.1 | 700 |  | Section heading. |
| `heading-3` | 20px / 1.2 | 700 |  | Card titles, sub-sections. |
| `eyebrow` | 13px / 16px | 700 |  | Kicker above a heading, uppercase, in ink-muted or accent-text. |
| `body-lg` | 18px / 28px | 400 |  | Lead paragraph under a page title. |
| `body` | 16px / 24px | 400 |  | Default body copy, form labels. |
| `label` | 14px / 20px | 500 |  | Form labels, buttons, tags. |
| `caption` | 13px / 18px | 400 |  | Captions, footnotes, metadata in ink-muted. |
| `serif-body` | 18px / 30px | 400 |  | Long-form reading: reports, letters, essays. |

## Spacing

| Token | Value | Use |
|---|---|---|
| `space-1` | `4px` | Icon to label gap. |
| `space-2` | `8px` | Tag padding, tight stacks. |
| `space-3` | `12px` | Button vertical padding, input padding. |
| `space-4` | `16px` | Card padding on mobile, default stack gap. |
| `space-6` | `24px` | Card padding, gutter. |
| `space-8` | `32px` | Between related sections. |
| `space-12` | `48px` | Between page sections. |
| `space-16` | `64px` | Hero padding, band height unit. |

## Radii

| Token | Value | Use |
|---|---|---|
| `radius-0` | `0px` | Default for everything: buttons, cards, bands. The system is square like the flag. |
| `radius-1` | `2px` | Inputs and tags only, to soften small controls. |
| `radius-full` | `9999px` | Status dots only. |

## Components

| Component | Group | What it is |
|---|---|---|
| **Alert** | Status | A bordered message block for info, success, warning and error, with an icon and a bold title. |
| **Button** | Actions | Square, uppercase action buttons with a 44px minimum height: primary, secondary, danger, text and disabled. |
| **Card** | Content | A square content card for services and links: eyebrow, title, short body and one link, with a 3px flag-blue top edge. |
| **FlagBand** | Brand | The Chicago flag drawn from tokens: two flag-blue bars and four accent six-pointed stars on surface, for headers, hero bands and dividers. |
| **SectionHeading** | Brand | A page or section title set in Big Shoulders, uppercase, over a 3px accent rule, with an optional eyebrow. |
| **Tag** | Status | A small label for metadata and status, with an optional status dot. |
| **TextField** | Forms | A labeled text input with optional hint and error message, 44px tall. |

Props for each component are in `Chicago 2026/api/components/<Name>.md` inside the zip; a rendered preview of each is in `components/<Name>/preview.html` and in the [explorer](https://princemanjee.github.io/Design-Systems/#chicago-2026).

## Design guide

The system's own guide, as shipped in its `README.md`.

### Principles

- **Square and flat, like the flag.** Every corner is `radius-0`. Depth comes from borders and bands, not shadows.
- **The flag is the grid.** Layouts stack in horizontal bands (white, blue, white, blue, white) the way the flag does.
- **One red star does the work.** `star-red` is a mark, not a paint bucket. Use it for stars, the heading rule and danger, and little else.
- **Plain language first.** Residents come to do a task. Lead with the verb.

### Content fundamentals

- Write to the resident as "you"; write for the City as "we" only when a real department is speaking.
- Sentence case for body copy, buttons inside sentences, alerts and form labels. UPPERCASE only for Big Shoulders headings, eyebrows and button labels (set by CSS, typed in sentence case).
- Lead with the action: "Pay a water bill", "Report a pothole", "Check status".
- Spell out department names; avoid acronyms on first use ("Chicago Department of Public Health", not "CDPH").
- Use numerals for numbers, dates and times ("5 p.m.", "January 5").
- No emoji. No exclamation marks in service copy.

### Color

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

### Typography

- **Big Shoulders Display** (`display`): `display-xl`, `display-lg`. Heroes, banners, signage. Uppercase, weight 800.
- **Big Shoulders Text** (`heading`): `heading-1` to `heading-3`. Page, section and card titles.
- **Roboto** (`body`): `body-lg`, `body`, `label`, `caption`, `eyebrow`. Everything people read to complete a task.
- **Lora** (`serif`): `serif-body` for reports, letters and long reading.

All four load from Google Fonts (`components/bundle.css` imports them). Never set the City's name or a heading in an italic, a script or a serif display face; the CDS guide lists those as incorrect.

### The star and the flag

- The Chicago star has **six long, sharp points**. The motif in `assets/Motifs/star-red.svg` has an inner-to-outer radius of 0.37, measured from the supplied CDS star art. Never use a five-pointed star or a fat six-pointed star.
- The flag (see `FlagBand` and `assets/Motifs/flag.svg`): white 1/6, blue 1/6, white 1/3, blue 1/6, white 1/6, with four evenly spaced red stars. Never recolor the bars red or the stars blue, and never respace the stars.
- What it means, for copy and storytelling: the two blue bars are the Chicago River and its two branches; the center white bar is the West Side; the outer white stripes are the North and South Sides. The four stars stand for Fort Dearborn, the Great Chicago Fire of 1871, the World's Columbian Exposition of 1893 and the Century of Progress Exposition of 1933.

### Logos and the seal

- This system ships no logo. Official City lockups (the Flag Blue rectangle, star and CHICAGO wordmark, with or without the Mayor's name) come only from the City's 2FM asset library and need City approval. Do not rebuild them from these tokens.
- The municipal seal is reserved for official correspondence and legal notices. Do not use it in work built with this theme, and never next to a logo mark.
- Products made with this theme set their own name in `heading-1` or `display-lg` type.

### Layout and spacing

- 4px base. Stack gaps `space-4`; card padding `space-6`; between sections `space-12`; hero padding `space-16`.
- Bands run full width. Content inside sits in a 12-column grid, max 1200px, `space-6` gutters.
- Clear space around the star motif equals the star's height.
- Borders: `border-hairline` for edges, `border-rule` for the red heading rule and the blue card top, `border-focus` for focus.
- Shadows: none, except `shadow-raised` on menus and popovers in Lakefront.

### Iconography

- CDS uses thin gray line icons, often with a small badge such as $ or a check at the lower right. The official SVG set lives in the City's 2FM library and is not included here.
- Until it is added, the Alert icons are simple 24px line icons drawn for this system (2px stroke, `currentColor`). They are stand-ins, not CDS icons.
- Icons take the color of their text (`ink`, `ink-muted` or a status token). No emoji, no filled multicolor icons.

### Imagery

- Favor the city at night: the lit skyline over the lake, with the flag bands laid over it. Mirrored skyline silhouettes in `flag-blue` on `black` are on theme.
- Use only photography and illustration you have rights to. Never use watermarked stock previews.
- Do not overlay text on busy photos; put text on a `surface` or `surface-inverse` band instead.

### Accessibility

- Text meets 4.5:1 on its named grounds in both themes (3:1 at 24px and up); control borders, focus rings and icons meet 3:1. The figures are in each token's usage note.
- Touch targets are at least 44px tall.
- Focus is always visible: 2px `focus` outline, 2px offset.
- Success and danger differ in hue more than lightness, so every status carries a word or icon.
