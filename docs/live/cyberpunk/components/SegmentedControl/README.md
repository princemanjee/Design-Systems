# SegmentedControl

A radio group of two to four short options in one sharp track; the selected segment is the three-stop primary gradient with white text.

**Provide:** `options` (strings or `{ value, label, disabled }`), `value`/`defaultValue`, `onChange(value)`, an `aria-label`. Optional `block`.

- `seg-bright`, `seg-mid`, `seg-deep` with `on-seg` white; every stop meets body contrast against white.
- Unselected segments are `text-secondary`, brightening to `text` on hover. Arrow keys skip disabled options.
