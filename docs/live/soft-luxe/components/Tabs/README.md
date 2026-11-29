# Tabs

Pill tabs over a hairline. The selected tab lifts onto a card pane with the rim and takes `primary-ink`.

## Markup

`<div class="sl-tabs" data-auto role="tablist"><button role="tab" class="sl-tab" aria-selected="true" aria-controls="p1">Details</button>…</div>` followed by `<div class="sl-tabpanel" id="p1" role="tabpanel">` siblings. With `data-auto`, `SoftLuxe.init()` switches panels and handles arrow keys.

## You provide

The tab labels (one or two words), the panels, and matching `aria-controls` and `id` pairs.

## Do not

- Nest tabs inside tabs.
