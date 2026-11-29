# Table

A plain table inside a card. The header sits on a wavy `border-strong` divider, rows on wavy `border` lines; figures are tabular and right aligned.

## Markup

`<div class="og-card og-table-wrap"><table class="og-table"><thead>…</thead><tbody>…</tbody></table></div>`. Add `is-num` to numeric cells and headers.

## You provide

Column headers with `scope="col"`, the rows, and `aria-selected="true"` on a chosen row.

## States

Row hover and pressed tint to `surface-3`. Selected rows sit on `primary-soft`.

## Do not

- Add vertical rules, straight rules or zebra stripes.
- Squeeze the row padding below `space-3`.
