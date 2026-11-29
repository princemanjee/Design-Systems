# Tooltip

A small inverted pane (`tooltip-fill` with `tooltip-text`) with the uneven `shape-small` corners and the leaf rim. It names or explains the thing it points at, in one short sentence.

## Markup

`<span class="og-tooltip" role="tooltip" id="t1">Ships in two working days</span>`, referenced from its trigger with `aria-describedby="t1"`. Positioning and show or hide are yours.

## You provide

The sentence, the position, and showing it on both hover and keyboard focus.

## Do not

- Put anything a person must read to finish the task in a tooltip.
- Put links or buttons inside one.
