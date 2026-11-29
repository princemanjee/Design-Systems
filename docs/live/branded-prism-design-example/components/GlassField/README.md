The form field wrapper: label, required marker, the control slot, and a helper or error line.

Wrap every form control in it. Use one field per control.

| Prop | Values | Default |
|---|---|---|
| `label` | string (required) | |
| `htmlFor` | id of the control (required); also names the helper as `<htmlFor>-helper` | |
| `required` | boolean: shows a `*` marker | `false` |
| `error` | string: switches to `glass-field--error`, helper gets `role="alert"` | |
| `helperText` | string shown under the control when there is no error | |

**Consumer provides:** exactly one `GlassInput`, `GlassSelect` or `GlassTextarea` in the slot, with `ariaDescribedBy="<htmlFor>-helper"` and `hasError` set to match.
