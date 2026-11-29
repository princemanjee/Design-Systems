# Card

A self-contained object: one title, a short body, an optional footer.

## What you provide

Provide `title`, `children`, and optionally `eyebrow`, `footer`, `interactive` (hover and keyboard focus) and `selected`.

## Use

- A card is one thing. Two things are two cards.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
