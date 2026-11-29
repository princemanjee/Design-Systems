# Card

An opaque pane with `radius-card` corners, the 1px rim, and `shadow-card`. The pane runs 0.02 L darker from top (`card-fill`) to bottom (`card-fill-low`).

## Markup

`<article class="sl-card"><h3 class="sl-title">Cotton rag</h3><p class="sl-text">…</p></article>`. Add `sl-card--action` when the whole card is clickable.

## You provide

A title in the `title` style, the content, and for an action card a single link or button target plus `tabindex`. Mark a chosen card with `aria-selected="true"`.

## Do not

- Put a card inside a card.
- Add a coloured stripe or a heavier border: the rim and the shadow are the edge.
