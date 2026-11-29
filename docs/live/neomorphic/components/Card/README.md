# Card

A self-contained object: one title, a short body, an optional footer.

## What you provide

Provide `title`, `children`, and optionally `eyebrow`, `footer`, `interactive` (hover and keyboard focus) and `selected`.

## Use

- A card is one thing. Two things are two cards.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
