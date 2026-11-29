# Toast

A card pane on `shadow-panel` that reports what just happened. A small status dot carries the colour; the title carries the meaning.

## Markup

`<div class="og-toast" role="status"><span class="og-dot og-dot--success" aria-hidden="true"></span><div class="og-toast-body"><span class="og-toast-title">Saved</span><span class="og-secondary">Order 1184 is saved.</span></div><button class="og-icon-btn" aria-label="Dismiss">&times;</button></div>`. Use `role="alert"` for failures.

## You provide

A one or two word title, one sentence, where it appears, and how long it stays (failures stay until dismissed).

## Do not

- Stack more than three.
- Use a toast for something that needs a decision: that is a Dialog.
