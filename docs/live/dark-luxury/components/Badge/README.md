# Badge

A short status word in a small soft-cornered pane, outlined in its tone.

**Provide:** `children` (one or two words, sentence case), `tone` (`neutral`, `primary`, `accent`, `success`, `warning`, `danger`), optional `solid` for a selected primary badge, `bead={false}` to drop the dot.

- Each tone pairs a `*-soft` fill with its `on-*-soft` text and a 1px line in the tone itself; the word carries the meaning, the colour confirms it.
- The `accent` badge is the gold one: gold is its outline only, on a sunken fill.
- Badges are not interactive; for selection, use a SegmentedControl or a Button with `selected`.
