# NavBar

The top-level navigation strip: brand name, links and actions.

## What you provide

Provide `brand` (plain text; this family ships no logos), `items` (`{label, href, current, onClick}`) and optional `actions`. The current page carries `aria-current="page"`.

## Use

- Five links at most; actions on the right.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
