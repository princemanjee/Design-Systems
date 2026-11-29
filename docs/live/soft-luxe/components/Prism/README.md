# Prism

The live theme control shared by the whole family. Its structure and behaviour are fixed; here it is drawn in the Soft Luxe panel material.

## Use

Load `components/bundle.js`, then call `SoftLuxe.Prism.restore()` in the document head (it applies the saved state before first paint) and `SoftLuxe.Prism.mount()` once the body exists. Every page of a Soft Luxe product carries it.

## What it does

A 48px round trigger sits 20px from the bottom-left corner (44px and 16px below 768px wide). The panel opens above it: Mode (Light, Dark, Hybrid, System), Mixing model (Analogous, Split-comp, Complement), Hue (0 to 360), Contrast (AA, AAA), twelve single-hue swatches, seven fixed palettes, and Reset to defaults.

Every change regenerates the full OKLCH palette, writes it to the root element as custom properties, and saves it to localStorage under `prism:soft-luxe`. Dragging the hue slider moves only the readout; the palette changes on release. A palette locks Hue and Mixing model until a swatch is picked or the panel is reset. System follows the operating system between light and dark and never resolves to Hybrid. Escape or a click outside closes the panel.

## Defaults

Mode System, mixing Analogous, hue 263, contrast AA, swatch Royal Default.

## Do not

- Restyle the trigger or the swatch chips: they stay round in every member of the family.
- Mount it twice.
