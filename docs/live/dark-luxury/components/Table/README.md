# Table

Rows of comparable records inside a hairline pane; the header is set off by a gold rule, the rows by dim hairlines.

**Provide:** `columns` (`[{ key, label, numeric, render(row) }]`), `rows`, optional `caption`, `selectable` with `onSelect(index)`, `selectedIndex`.

- Header cells in `type-small`, `text-muted`, sentence case over a `border-strong` rule. Numeric columns align right with tabular figures.
- Hover raises a row to `surface-raised`; the selected row takes `primary-soft` with `on-primary-soft` text and `aria-selected`.
- Selectable rows take focus and select with Enter or Space.
