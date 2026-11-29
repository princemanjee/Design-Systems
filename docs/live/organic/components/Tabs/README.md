# Tabs

Pill tabs over a wavy divider. The selected tab lifts onto a card pane with the leaf rim and takes `primary-ink`.

## Markup

`<div class="og-tabs" data-auto role="tablist"><button role="tab" class="og-tab" aria-selected="true" aria-controls="p1">Details</button>…</div>` followed by `<div class="og-tabpanel" id="p1" role="tabpanel">` siblings. With `data-auto`, `Organic.init()` switches panels and handles arrow keys.

## You provide

The tab labels (one or two words), the panels, and matching `aria-controls` and `id` pairs.

## Do not

- Nest tabs inside tabs.
