# SegmentedControl

A radio group drawn as segments; the selected one carries the three-stop primary gradient and white text.

## What you provide

Provide `label` (the group name, for assistive tech), `options`, and `value` with `onChange` or `defaultValue`. Arrow keys, Home and End move the selection.

## Use

- Two to five short options. Unselected segments are plain text that brightens on hover.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
