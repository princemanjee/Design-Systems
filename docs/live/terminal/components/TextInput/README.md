# TextInput

A single-line text field with its label and help text.

- Provide: `<div class="t-field">` holding a `<label class="t-label">`, an `<input class="t-input">` and optional `<p class="t-help">`.
- Always a visible label; placeholder is an example, never the label.
- Invalid: `aria-invalid="true"` plus help text that says what to fix.
- On focus the field inverts to a phosphor fill with black text and caret, the way a terminal shows the active line.

States shown: rest, hover, pressed, focus, disabled, selected.
