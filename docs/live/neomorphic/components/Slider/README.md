# Slider

A range input with a live readout.

## What you provide

Provide `label`, `min`, `max`, `step`, and `value` with `onChange` or `defaultValue`. `format` turns the number into the readout text ("80%").

## Use

- Show the value; a slider without a readout is a guess.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
