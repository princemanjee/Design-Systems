# Button

A control for actions: neon text on dark inside a 2px neon edge, glowing only on hover.

**Provide:** `children` (a verb-first label in sentence case), `variant` (`secondary` default, `primary`, `ghost`, `danger`), `onClick`. Optional `size="sm"`, `block`, `selected` (renders `aria-pressed`), `disabled`.

- `secondary` is the default: `primary` text on `bg` with a 2px `primary` edge. Hover adds `shadow-control-hover`, the only light a control ever carries.
- `primary` fills with the neon (`primary`, `on-primary` ink). Use it once per view.
- `ghost` uses the quiet `border` line and `text-secondary`, turning neon on hover.
- `danger` is `danger` text and edge; hover takes the `metal-danger` finish, pressed fills `danger` with `on-danger` ink. A selected button takes `metal-primary`.
- Corners are sharp. No arrows in labels, no tracked capitals. Focus is a 2px near-white `focus` ring offset 3px, so it never reads as neon.
