The secondary brand identity: a polished glass orb holding an embossed rounded chevron.

Pair it with `BrandName` in the nav header, page header and footer. Do not recolor or redraw it; outside the live component use `assets/Logos/favicon.svg`.

| Prop | Values | Default |
|---|---|---|
| `size` | `sm` (32px), `md` (48px), `lg` (96px), `xl` (140px, hero lockup), `hero` (280px, standalone) | `md` |
| `ariaLabel` | accessible name | "P. R. Manjee brand mark" |

The chevron uses the `#prism-embossed-pronounced` SVG filter. The page must include the site's filter defs (from `BaseLayout.astro`; the previews inline them). Inside a hovered link or button the orb lifts slightly.
