# Slider

A range on a 3px line: the filled part is the gold `border-strong` line, the rest the dim `border`; the thumb is a small round pane.

**Provide:** `label`, `min`, `max`, `step`, `value`/`defaultValue`, `onChange(value)`, optional `format(value)` for the readout.

- The readout sits right of the label in `type-readout` with tabular figures, coloured `link`.
- Gold is only ever the line here: the thumb fills with `primary` on hover, never gold.
