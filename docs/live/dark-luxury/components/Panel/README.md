# Panel

The main pane of depth: opaque, one step lighter than the ground, with a gold hairline rim, a 1px lighter inner line and a lacquer gloss across its top.

**Provide:** `title` (renders the title bar), optional `actions` (small buttons), `children`, optional `footer`.

- Fill `material-panel-fill`, rim `material-panel-edge` (gold), inner line `material-panel-highlight`, `radius-lg`.
- `shadow-panel` layers three drops (alpha 0.5, 0.45, 0.4, never above 0.6) with `inset 0 20px 30px -20px` white at 8%.
- The title bar is `material-titlebar-fill` with a `border` underline and its own gloss; the title is `type-h4` in the display face.
