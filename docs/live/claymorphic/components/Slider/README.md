# Slider

A range input with a live readout.

## What you provide

Provide `label`, `min`, `max`, `step`, and `value` with `onChange` or `defaultValue`. `format` turns the number into the readout text ("80%").

## Use

- Show the value; a slider without a readout is a guess.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Claymorphic

Opaque clay: 2px rim 0.14 L darker, one drop to the bottom-right, light inside at the top-left and dark inside at the bottom-right. Controls are full pills.
