# Button

A gold-line control for actions; the secondary (outline, no fill) is the default and the primary is the one jewel fill per view.

**Provide:** `children` (a verb-first label in sentence case), `variant` (`secondary` default, `primary`, `ghost`, `danger`), `onClick`. Optional `size="sm"`, `block`, `selected` (renders `aria-pressed`), `disabled`.

- Use `primary` once per view, for the thing the view is for. It is the only filled button: a deep `primary` jewel inside a `border-strong` gold rim with `on-primary` text.
- Use `secondary` for everything else. It is a 1px `border-strong` gold line with no fill; hover adds the `surface` fill and the `inner-line`.
- `ghost` drops to the dim `border` hairline for tertiary actions.
- `danger` is a `danger` line with `danger` text; hover tints with `danger-soft`, pressed fills `danger`.
- Never put an arrow or chevron in a label, never use tracked capitals, and never fill a button with gold.
- Focus is a 2px `focus` ring offset 3px, brand-hued so it is never confused with the gold trim.
