# Select

A native select dressed in the field material.

## What you provide

Provide `label` and `options` (strings or `{value, label}`), plus select props. The native popup keeps keyboard and screen reader behaviour intact.

## Use

- Use a segmented control instead when there are three or fewer options and they fit.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
