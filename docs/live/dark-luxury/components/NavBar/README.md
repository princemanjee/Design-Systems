# NavBar

The site bar: the brand in the display face, a row of links, and an end slot for one action.

**Provide:** `brand`, `items` (`[{ label, href, current, disabled, onClick }]`), optional `end` (usually one primary button), optional `aria-label` (default "Main").

- A hairline pane (`border`, `radius-lg`, `shadow-card`). The brand mark is a small gold-rimmed lozenge of `primary`.
- The current link carries `aria-current="page"`, a `primary-soft` tint and a gold rim. Other links are `text-secondary`, gaining a hairline on hover.
