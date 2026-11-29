# Button

A pill with the rim. Use one primary button per view for the thing the view is for; everything else is secondary or ghost.

## Markup

`<button class="sl-btn sl-btn--primary">Save order</button>`. Variants: none (secondary), `sl-btn--primary`, `sl-btn--ghost`, `sl-btn--danger`. `sl-btn--block` fills the row.

## You provide

The label (a verb first, sentence case: "Save order"), the `type`, and the handler. For a toggle, set `aria-pressed`.

## States

Hover lifts 1px onto `shadow-card`. Pressed drops 1px into `shadow-pressed`. Focus is the 2px `focus` ring. Disabled goes flat on `surface-3` with no rim glint. Selected (`aria-pressed="true"`) sits on `primary-soft`.

## Do not

- Put arrows or chevrons on a button.
- Use danger for anything that can be undone.
- Track or capitalise the label.
