# PrismPanel

The live theme control every page of the family carries.

## What you provide

Mount `<PrismPanel />` once per page. It renders the round trigger at the bottom left and the panel above it. It reads and writes this system's engine (`engine`): mode, mixing model, hue, contrast, swatches and palettes, saved to localStorage. Call `engine.restore()` in the document head, after the bundle, so the saved look is applied before first paint.

## Use

- The structure and behaviour are fixed across the family; only the material is this system's.
- The trigger and swatch chips stay round in every style.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
