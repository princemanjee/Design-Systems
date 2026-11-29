# Table

A plain table inside a card. The header sits on a `border-strong` rule, rows on hairlines; figures are tabular and right aligned.

## Markup

`<div class="sl-card sl-table-wrap"><table class="sl-table"><thead>…</thead><tbody>…</tbody></table></div>`. Add `is-num` to numeric cells and headers.

## You provide

Column headers with `scope="col"`, the rows, and `aria-selected="true"` on a chosen row.

## States

Row hover and pressed tint to `surface-3`. Selected rows sit on `primary-soft`.

## Do not

- Add vertical rules or zebra stripes.
- Squeeze the row padding below `space-3`.
