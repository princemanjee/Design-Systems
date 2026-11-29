# Slider

A native range input: an 8px pill track that fills with `primary` up to the value, and a cream thumb with the rim and a soft halo.

## Markup

`<input type="range" class="sl-range" min="0" max="100" value="60">` under a `sl-label`. `SoftLuxe.init()` keeps the fill in step with the value by setting `--pct`.

## You provide

The label, `min`, `max`, `step`, and a visible readout when the exact number matters.

## Do not

- Use a slider for a value people need to type exactly.
