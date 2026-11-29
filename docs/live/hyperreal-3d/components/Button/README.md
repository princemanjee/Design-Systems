# Button

A pressable action in four variants: primary, secondary, ghost and danger.

## What you provide

Provide `children` (the label, sentence case, no arrow glyphs), `variant`, and the usual button props (`onClick`, `type`, `disabled`). `selected` makes it a toggle with `aria-pressed`. `size="sm"` for dense toolbars.

## Use

- One primary per view. Secondary for the rest; ghost for low-weight actions such as Cancel.
- Danger only for destructive actions, and say what is destroyed in the label ("Delete project").
- Never put an arrow on a button: the label carries the meaning.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
