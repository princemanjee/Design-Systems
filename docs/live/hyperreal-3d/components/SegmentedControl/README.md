# SegmentedControl

A radio group drawn as segments; the selected one carries the three-stop primary gradient and white text.

## What you provide

Provide `label` (the group name, for assistive tech), `options`, and `value` with `onChange` or `defaultValue`. Arrow keys, Home and End move the selection.

## Use

- Two to five short options. Unselected segments are plain text that brightens on hover.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
