# Toast

A brief message about something that just happened: a tone lozenge, a title, one line, an optional dismiss.

**Provide:** `title`, optional `children` (one line), `tone` (`info`, `success`, `warning`, `danger`), optional `onClose`.

- `role="status"`, or `role="alert"` for danger. The tone is a small gold-rimmed lozenge plus the title's words; never a coloured side stripe.
- `surface`, `border` hairline (a `danger` line for danger), `radius-md`, `shadow-float`.
