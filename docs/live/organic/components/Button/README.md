# Button

A pebble with the 1px leaf rim and the inner glow: one of the four uneven `shape-control` shapes, so a row of buttons never repeats a shape. Use one primary button per view for the thing the view is for; everything else is secondary or ghost.

## Markup

`<button class="og-btn og-btn--primary">Save order</button>`. Variants: none (secondary), `og-btn--primary`, `og-btn--ghost`, `og-btn--danger`. `og-btn--block` fills the row.

## You provide

The label (a verb first, sentence case: "Save order"), the `type`, and the handler. For a toggle, set `aria-pressed`.

## States

Hover lifts 1px onto `shadow-card`. Pressed drops 1px into `shadow-pressed`. Focus is the 2px `focus` ring. Disabled goes flat on `surface-3` with no glow. Selected (`aria-pressed="true"`) sits on `primary-soft`.

## Do not

- Put arrows or chevrons on a button.
- Use danger for anything that can be undone.
- Track or capitalise the label.
