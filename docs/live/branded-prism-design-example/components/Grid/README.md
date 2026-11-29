A CSS grid with fixed columns or auto-fit cells and a token gap.

| Prop | Values | Default |
|---|---|---|
| `columns` | 1 to 6 fixed columns | |
| `min` | minimum cell width (e.g. `"280px"`); switches to auto-fit via `--grid-min` | |
| `gap` | `space-*` keys, `2xs` to `4xl` | `lg` |
| `as` | `div` `section` `ul` `ol` | `div` |

Use `min` for card lists that should reflow; `columns` for fixed editorial layouts.
