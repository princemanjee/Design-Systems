# Select

A native select dressed in the field material.

## What you provide

Provide `label` and `options` (strings or `{value, label}`), plus select props. The native popup keeps keyboard and screen reader behaviour intact.

## Use

- Use a segmented control instead when there are three or fewer options and they fit.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
