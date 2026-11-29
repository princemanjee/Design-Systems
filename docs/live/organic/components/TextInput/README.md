# TextInput

A pebble-shaped well with the leaf rim. The label always sits above the well, with room between.

## Markup

`<label class="og-field"><span class="og-label">Client name</span><span class="og-well"><input class="og-input"></span><span class="og-hint">Optional hint</span></label>`. The rim and focus ring live on `.og-well`, so the input itself stays bare.

## You provide

The label text, the input `type` and `name`, and any hint. For an error add `is-invalid` to the well, `aria-invalid="true"` to the input, and a `og-hint og-hint--error` line that says how to fix it.

## States

Hover strengthens the rim to `border-strong`. Focus shows the `focus` ring and a `primary-ink` rim. Disabled goes flat on `surface-3`. "Selected" for an input is the filled, active field (`is-selected`).

## Do not

- Use the placeholder as the label.
- Pack fields edge to edge: keep `space-5` between them.
