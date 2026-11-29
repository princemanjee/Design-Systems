# Table

A data table with a header rule, row hover and a selected row.

## What you provide

Provide `columns` (`{key, label, align, render}`), `rows`, optional `caption` and `selectedRow`. The scroller is keyboard focusable for wide tables.

## Use

- Right-align numbers (`align: "end"`); they get tabular figures.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Neomorphic

Moulded from the ground: raised by `panel-shadow` or `control-shadow`, pressed by `card-shadow`, `field-shadow` or `control-shadow-pressed`. The rim is 1px at alpha 0.12.
