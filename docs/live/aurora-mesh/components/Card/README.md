# Card

A self-contained object: one title, a short body, an optional footer.

## What you provide

Provide `title`, `children`, and optionally `eyebrow`, `footer`, `interactive` (hover and keyboard focus) and `selected`.

## Use

- A card is one thing. Two things are two cards.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
