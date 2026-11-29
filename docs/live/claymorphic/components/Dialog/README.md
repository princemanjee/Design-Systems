# Dialog

A modal with a title bar, a body and actions; traps focus and closes on Escape.

## What you provide

Provide `open`, `title`, `onClose`, `children` and `actions`. Focus moves in on open and returns to the trigger on close. `contained` keeps it inside its parent for previews.

## Use

- The destructive or primary action goes last.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Claymorphic

Opaque clay: 2px rim 0.14 L darker, one drop to the bottom-right, light inside at the top-left and dark inside at the bottom-right. Controls are full pills.
