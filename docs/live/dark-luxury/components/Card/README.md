# Card

A hairline pane for one item: title in the display face, a line of copy, an optional footer.

**Provide:** `title`, `body` and/or `children`, optional `footer`. Pass `onClick` or `interactive` to make the whole card a button; `selected` renders `aria-pressed`.

- Fill `material-card-fill`, edge `material-card-edge` (the dim gold hairline), `radius-md`, `shadow-card` (two shallow layers and a faint gloss).
- Interactive cards turn their hairline gold on hover. Selected cards take `primary-soft` and the `inner-line`.
- Cards never carry a coloured side stripe and never a gold fill.
