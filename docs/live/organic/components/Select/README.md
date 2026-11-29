# Select

A native select inside the pill well, with a drawn chevron. The menu itself is the platform's own.

## Markup

`<span class="og-well"><select class="og-select">…</select><span class="og-chevron" aria-hidden="true"></span></span>` inside a `og-field` with a `og-label`.

## You provide

The label, the options, and the `name`. Use it for five or more choices; for two to four, prefer SegmentedControl or Radio.

## Do not

- Leave the first option as a fake label such as "Choose one": the label above does that job.
