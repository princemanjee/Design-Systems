# Tooltip

A short description that appears on hover and keyboard focus.

## What you provide

Wrap exactly one focusable element; provide `content`. `open` forces it for documentation.

## Use

- Never put the only copy of important information in a tooltip.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
