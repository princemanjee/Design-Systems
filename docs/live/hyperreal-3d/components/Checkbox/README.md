# Checkbox

An independent on/off choice with its label.

## What you provide

Provide `label` and checkbox props (`checked`, `defaultChecked`, `onChange`, `disabled`). The real input stays in the page, visually hidden, so it is keyboard and screen reader native.

## Use

- Use for choices that do not take effect until a form is sent; use Switch for immediate settings.

## States

Rest, hover, pressed, focus, disabled and selected (where the component has one). Every state also exists as a class (`is-hover`, `is-pressed`, `is-focus`) or a `state` prop, so documentation can show it without a pointer. Focus is always a 2px `focus` ring.

## In Hyperreal 3D

A slab: front face, top and left side slivers, bevel, and a four-layer contact shadow. Depth is set per object with `--d` (panel 8px, section 7, card 6, title bar 5, control 4).
