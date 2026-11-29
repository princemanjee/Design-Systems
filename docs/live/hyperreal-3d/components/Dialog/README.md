# Dialog

A modal with a title bar, a body and actions; traps focus and closes on Escape.

## What you provide

Provide `open`, `title`, `onClose`, `children` and `actions`. Focus moves in on open and returns to the trigger on close. `contained` keeps it inside its parent for previews.

## Use

- The destructive or primary action goes last.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
