# SegmentedControl

A radio group of two to four short options in one sunken track; the selected segment is the three-stop primary gradient with white text.

**Provide:** `options` (strings or `{ value, label, disabled }`), `value`/`defaultValue`, `onChange(value)`, an `aria-label`. Optional `block` to fill the width.

- Selected: `seg-bright` to `seg-mid` to `seg-deep` with `on-seg` (white) text and a gold rim; all three stops meet body contrast against white.
- Unselected segments are plain `text-secondary` and brighten to `text` on hover.
- Arrow keys move the selection and skip disabled options. The track takes `radius-sm`.
