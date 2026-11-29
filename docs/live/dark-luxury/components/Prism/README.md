# Prism

The family's live theme control, drawn in Dark Luxury's panel material. Mount `<Prism />` once per page: it renders the round trigger fixed bottom-left and opens the panel above it.

**Provide:** nothing. `inline` renders the panel open in place (previews only); `defaultOpen` opens it on mount.

- Sections in order: Mode (Dark selected, the rest disabled, under "Style decides: Dark Luxury is always dark."), Mixing model, Hue, Contrast, Swatches, Palettes, then Reset to defaults.
- Every change regenerates the whole OKLCH palette, writes it as custom properties on the root element and saves it to localStorage under `darkluxury.prism.v1`. The bundle restores a saved state as soon as it loads, before the page paints.
- Dragging the hue slider moves only the readout; the palette regenerates on release. A palette dims Hue and Mixing model to 40% and makes them inert until a swatch or Reset.
- Escape and a click outside close the panel. The trigger and the chips stay round; every other corner takes `radius-sm` or `radius-lg`.
