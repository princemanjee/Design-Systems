# NavBar

The app bar: the brand in the display face beside a small neon square, a row of links, and an end slot for one action.

**Provide:** `brand`, `items` (`[{ label, href, current, disabled, onClick }]`), optional `end`, optional `aria-label`.

- A sharp `surface` bar with a quiet 2px `border`. Links are controls: neon edge and glow on hover; the current link carries `aria-current="page"` and `primary-soft`.
