The Prism control panel: the live theme control every Glass page carries (mode, mixing model, hue, contrast, swatches, palettes, reset).

```jsx
<PrismPanel />
```

Mount once, at the end of the page. It writes `data-mode`, `data-contrast`, `--hue`, `--accent-shift` and `--chroma` on `<html>` and saves to localStorage (`glass-prism-state`). Add `<script src="components/prism/prism-boot.js"></script>` in `<head>` to restore before first paint. `PrismTheme.apply(state)` themes a page without the panel.
