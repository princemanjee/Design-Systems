# Dialog

A panel with a title bar, centred on the `scrim`. It asks one question and offers at most two answers.

## Markup

`<div class="sl-scrim"><section class="sl-panel sl-dialog" role="dialog" aria-modal="true" aria-labelledby="t"><header class="sl-titlebar"><h2 class="sl-title" id="t">Cancel this order?</h2></header><div class="sl-panel-body">…<div class="sl-dialog-actions">…</div></div></section></div>`. Make the scrim `position:fixed; inset:0` in a product; the preview shows it inline.

## You provide

The question as the title, one or two sentences of consequence, the two buttons (the safe one first), focus trapping, and Escape to close.

## Do not

- Open a dialog from a dialog.
- Label the buttons "Yes" and "No": name the action.
