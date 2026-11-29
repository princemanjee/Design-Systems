# TextInput

A single-line text field with a visible label, an optional hint and an invalid state.

## What you provide

Provide `label` (required, always visible), and any input props (`value`, `onChange`, `type`, `placeholder`, `autoComplete`). `hint` sits under the field; with `invalid` it becomes the error message and the edge turns danger-ink.

## Use

- Placeholders are examples, not labels.
- Write the error as the fix ("Enter a full email address").

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Aurora Mesh

A veil: white at alpha 0.7 with a 20px backdrop blur, a 1px white edge at 35%, and a long cast shadow. The colour is all in the mesh behind it.
