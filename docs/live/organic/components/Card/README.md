# Card

An opaque pane on `card-fill` with the uneven `shape-card` corners, the 1px leaf rim, `shadow-card` with `glow-card`, and a faint fibre.

## Markup

`<article class="og-card"><h3 class="og-title">Sword fern</h3><p class="og-text">…</p></article>`. Add `og-card--action` when the whole card is clickable.

## You provide

A title in the `title` style, the content, and for an action card a single link or button target plus `tabindex`. Mark a chosen card with `aria-selected="true"`.

## Do not

- Put a card inside a card.
- Add a coloured stripe or a heavier border: the rim and the shadow are the edge.
- Square the corners or make them match. Cards in a run cycle through `shape-card` to `shape-card-4`.
