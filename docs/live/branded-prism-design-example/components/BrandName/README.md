The wordmark: "P. R. Manjee" set live in the display face with a polished specular bevel and royal halo.

Protected styles: Cormorant Garamond 600, `tracking-tight`, `brand-color`, all `!important`. Never restyle it and never set the name in another face.

| Prop | Values | Default |
|---|---|---|
| `variant` | `full` ("P. R. Manjee"), `short` ("Manjee"), `initials` ("PRM") | `full` |
| `size` | `xs` 25px (footer, mobile nav), `sm` 32px, `md` 56px, `lg` 76px, `xl` 64 to 104px fluid (hero) | `lg` |
| `inline` | boolean: inline-block | `false` |
| `as` | `span` `h1` `h2` `div` | `span` |

Needs the `#prism-polished`, `#prism-polished-small` and `#prism-polished-small-bright` SVG filters on the page; `xs` picks its filter from `--brand-filter-xs` per theme.
