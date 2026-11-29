# NavBar

The top-level navigation strip: brand name, links and actions.

## What you provide

Provide `brand` (plain text; this family ships no logos), `items` (`{label, href, current, onClick}`) and optional `actions`. The current page carries `aria-current="page"`.

## Use

- Five links at most; actions on the right.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
