# ListRow

One row in a list: a leading disc, a title, metadata and a trailing slot.

## What you provide

Provide `title`, and optionally `leading` (initials or a short glyph), `meta`, `trailing`, `selected`, `disabled`. `interactive` or `onClick` renders a real button.

## Use

- Keep titles to one line; metadata says when or who.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Prism

Thick glass: backdrop blur and saturate, a six-layer bevel, a three-layer drop and a wet sheen. In Neo mode the same object becomes matte sand modelled by a dual shadow.
