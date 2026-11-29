A native `<select>` restyled as a glass control with its own caret glyph.

Use it for any single choice from 3 or more options.

| Prop | Values | Default |
|---|---|---|
| `name` | string (required); default `id` | |
| `options` | `{ value: string; label: string }[]` (required) | |
| `placeholder` | first disabled option, shown in muted color until a value is chosen | |
| `value` | selected value | |
| `size` | `sm` `md` `lg` | `md` |
| `hasError`, `required`, `disabled`, `ariaDescribedBy` | as GlassInput | |

Markup: `div.glass-select-wrapper` > `select.glass-select` + `svg.glass-select-caret` (the `caret-down` icon).
