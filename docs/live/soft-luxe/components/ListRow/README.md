# ListRow

A row inside a card: a main line, an optional muted second line, and a right-hand value. Rows are divided by a hairline in `border`.

## Markup

`<ul class="sl-list"><li class="sl-row" tabindex="0"><span class="sl-row-main"><span>Ines Arroyo</span><span class="sl-small sl-muted">Wedding suite</span></span><span class="sl-small sl-muted">40 sheets</span></li>…</ul>` inside a `sl-card` with `padding:0`.

## You provide

The text for each slot, a `tabindex` and role when rows are selectable, and `aria-selected="true"` on the chosen row.

## States

Hover and pressed tint to `surface-3`. Selected sits on `primary-soft` with the control rim.

## Do not

- Put more than one action in a row.
