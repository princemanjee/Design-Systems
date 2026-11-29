# Tooltip

A short label that appears above its trigger on hover and keyboard focus.

**Provide:** `label` (a few words), exactly one focusable child. `open` forces it visible (previews only).

- Wires `aria-describedby` from the child to the tip. Never put essential information or interactive content in a tooltip.
- A small `surface-raised` pane with a gold rim and `shadow-float`, `radius-md`.
