# Toast

A transient message in four tones, announced politely (danger is announced assertively).

## What you provide

Provide `title`, optional `children`, `tone`, and `onClose` for a Dismiss button.

## Use

- One line of title, one of detail.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
