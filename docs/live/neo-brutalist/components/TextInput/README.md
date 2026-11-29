# TextInput

A single-line text field with its label and help text.

- Provide: `<div class="nb-field">` holding a `<label class="nb-label">`, an `<input class="nb-input">` and optional `<p class="nb-help">`.
- Always a visible label; placeholder is an example, never the label.
- Invalid: `aria-invalid="true"` plus help text that says what to fix.
- Fields are paper (`surface-1`) inside a 2px ink edge; hover and focus add the hard offset.

States shown: rest, hover, pressed, focus, disabled, selected.
