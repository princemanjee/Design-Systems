# Tabs

Switches between views of the same object, with full tablist semantics.

## What you provide

Provide `label` and `tabs` (`{id, label, content, disabled}`). Arrow keys, Home and End move between tabs; the panel is focusable.

## Use

- Tabs change what is shown, never what is saved.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
