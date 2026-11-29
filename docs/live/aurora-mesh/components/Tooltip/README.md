# Tooltip

A short description that appears on hover and keyboard focus.

## What you provide

Wrap exactly one focusable element; provide `content`. `open` forces it for documentation.

## Use

- Never put the only copy of important information in a tooltip.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
