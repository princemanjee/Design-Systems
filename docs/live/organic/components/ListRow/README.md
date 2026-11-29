# ListRow

A row inside a card: a main line, an optional muted second line, and a right-hand value. Rows are divided by a wavy line in `border`.

## Markup

`<ul class="og-list"><li class="og-row" tabindex="0"><span class="og-row-main"><span>Ines Arroyo</span><span class="og-small og-muted">Wedding suite</span></span><span class="og-small og-muted">40 pots</span></li>…</ul>` inside a `og-card` with `padding:0`.

## You provide

The text for each slot, a `tabindex` and role when rows are selectable, and `aria-selected="true"` on the chosen row.

## States

Hover and pressed tint to `surface-3`. Selected sits on `primary-soft` with the control rim.

## Do not

- Put more than one action in a row.
