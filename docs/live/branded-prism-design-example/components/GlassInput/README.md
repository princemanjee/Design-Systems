A single-line text input on the frosted glass surface (matte, no blur, in neomorphic).

Use it for every text, email, tel, url, number, search or password field. Never style a raw `<input>`.

| Prop | Values | Default |
|---|---|---|
| `name` | string (required); also the default `id` | |
| `type` | `text` `email` `tel` `url` `number` `search` `password` | `text` |
| `size` | `sm` `md` `lg` | `md` |
| `hasError` | boolean: error border and `aria-invalid` | `false` |
| `value`, `placeholder`, `required`, `disabled`, `readonly`, `autocomplete`, `inputmode`, `pattern`, `minlength`, `maxlength`, `min`, `max`, `step`, `ariaDescribedBy` | passed through | |

Markup: the input sits in a `span.glass-field-shell`, which carries the gloss overlay (inputs cannot host pseudo-elements). Placeholders use `color-fg-muted`.
