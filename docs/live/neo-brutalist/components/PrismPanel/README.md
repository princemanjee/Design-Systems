# PrismPanel

The Prism control panel: the live theme control every page of the family carries.

- Provide nothing but a call: `window.NeoBrutalist.Prism.mount()` after the body exists. It appends its own trigger and panel to `document.body` (or `options.target`).
- Trigger: 48px round button, 20px from the bottom-left corner (44px and 16px below 768px). Panel: 360px wide, at most 70% of the viewport height, opens above the trigger, closes on Escape or a click outside.
- Sections in order: Mode, Mixing model, Hue, Contrast, Swatches, Palettes, then Reset to defaults.
- State persists in `localStorage` under `prism:neo-brutalist` and is restored by `bundle.js` before first paint.
- Read or drive it from code with `Prism.state`, `Prism.set({ hue: 140 })` and `Prism.reset()`.
