The floating palette and theme controller (bottom-left): mode (Light, Dark, Hybrid, System, Neo), mixing model, base hue slider, AA or AAA contrast, mono swatches and fixed palette presets, and reset.

Exactly one per page, rendered by the layout; never add a second. It drives `src/lib/prism-runtime.ts`, which sets `data-theme` and writes generated OKLCH overrides (`--bg-*`, accents, `--panel-c1..c4`, `--oz-color`, `--bg-gradient`) on `<html>`, persisted to localStorage.

The preview is static, shown open, with the palette row abridged to three presets.
