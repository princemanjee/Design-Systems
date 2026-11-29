# TextInput

A single-line field in a sunken well with a hairline edge that turns gold on hover and focus.

**Provide:** `label` (sentence case), optional `hint`, `placeholder`, `value`/`defaultValue`, `onChange`, any native input props.

- The well is `surface-sunken` with the `shadow-well` inset and a 1px `border` hairline; hover and focus raise it to `border-strong` gold.
- Labels sit above in `type-small`, `text-secondary`. Placeholders use `text-muted` and never replace the label.
- Corner `radius-md` (5px). Text selection uses `primary-soft` with `on-primary-soft`.
