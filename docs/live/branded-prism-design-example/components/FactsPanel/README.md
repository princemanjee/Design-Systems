A stat and metric callout: a `GlassPanel` (md, unpadded) holding a definition list of label and value rows.

Use sparingly to surface 2 to 4 facts in one block (role, location, focus). Not for body content.

**Consumer provides:** `facts` (array of `{ label: string; value: string | string[] }`; arrays join with ", ") and an optional `title` (rendered as h3 in the display face).

Labels are uppercase `text-xs` in `color-fg-muted`; values in `color-fg-primary`.
