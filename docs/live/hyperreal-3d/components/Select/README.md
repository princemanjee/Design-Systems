# Select

A native select dressed in the field material.

## What you provide

Provide `label` and `options` (strings or `{value, label}`), plus select props. The native popup keeps keyboard and screen reader behaviour intact.

## Use

- Use a segmented control instead when there are three or fewer options and they fit.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
