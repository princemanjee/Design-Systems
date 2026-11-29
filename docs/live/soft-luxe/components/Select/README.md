# Select

A native select inside the pill well, with a drawn chevron. The menu itself is the platform's own.

## Markup

`<span class="sl-well"><select class="sl-select">…</select><span class="sl-chevron" aria-hidden="true"></span></span>` inside a `sl-field` with a `sl-label`.

## You provide

The label, the options, and the `name`. Use it for five or more choices; for two to four, prefer SegmentedControl or Radio.

## Do not

- Leave the first option as a fake label such as "Choose one": the label above does that job.
