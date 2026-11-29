# Card

A sharp pane for one item, edged with a plain 2px accent line and no light at all.

**Provide:** `title`, `body` and/or `children`, optional `footer`. Pass `onClick` or `interactive` to make the whole card a button; `selected` renders `aria-pressed`.

- `material-card-fill`, `material-card-edge` (`card-line`, the accent), `shadow-card` is none. Glow belongs to panels and controls, never cards: if every edge glows, none of them is neon.
- Hover raises the fill to `surface-raised`; selected takes the copper `metal-accent` finish with `metal-sheen`.
