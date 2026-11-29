# Textarea

A multi-line text field with the same label, hint and invalid rules as TextInput.

## What you provide

Provide `label` and textarea props (`rows`, `value`, `onChange`). It resizes vertically only.

## Use

- Use for anything longer than a sentence.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
