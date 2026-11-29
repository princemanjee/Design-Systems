# Slider

A native range input: an 8px pill track that fills with `primary` up to the value, and a round thumb in `on-primary` with the leaf rim.

## Markup

`<input type="range" class="og-range" min="0" max="100" value="60">` under a `og-label`. `Organic.init()` keeps the fill in step with the value by setting `--pct`.

## You provide

The label, `min`, `max`, `step`, and a visible readout when the exact number matters.

## Do not

- Use a slider for a value people need to type exactly.
