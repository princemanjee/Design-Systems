# ListRow

One row in a list: a leading disc, a title, metadata and a trailing slot.

## What you provide

Provide `title`, and optionally `leading` (initials or a short glyph), `meta`, `trailing`, `selected`, `disabled`. `interactive` or `onClick` renders a real button.

## Use

- Keep titles to one line; metadata says when or who.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
