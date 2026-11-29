# ListRow

One row in a list: a leading disc, a title, metadata and a trailing slot.

## What you provide

Provide `title`, and optionally `leading` (initials or a short glyph), `meta`, `trailing`, `selected`, `disabled`. `interactive` or `onClick` renders a real button.

## Use

- Keep titles to one line; metadata says when or who.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
