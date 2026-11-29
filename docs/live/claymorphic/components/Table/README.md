# Table

A data table with a header rule, row hover and a selected row.

## What you provide

Provide `columns` (`{key, label, align, render}`), `rows`, optional `caption` and `selectedRow`. The scroller is keyboard focusable for wide tables.

## Use

- Right-align numbers (`align: "end"`); they get tabular figures.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Claymorphic

Opaque clay: 2px rim 0.14 L darker, one drop to the bottom-right, light inside at the top-left and dark inside at the bottom-right. Controls are full pills.
