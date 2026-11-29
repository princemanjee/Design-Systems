# Table

Rows of comparable records in a sharp pane edged with the accent line; the header sits in a sunken band over an accent rule.

**Provide:** `columns` (`[{ key, label, numeric, render(row) }]`), `rows`, optional `caption`, `selectable` with `onSelect(index)`, `selectedIndex`.

- Hover raises a row and turns its text neon; selected takes `primary-soft` with `aria-selected`. Numeric columns align right with tabular figures.
