# Card

A square content card for services and links: eyebrow, title, short body and one link, with a 3px `flag-blue` top edge.

**Markup.** `article.c26-card` > `span.c26-card__eyebrow.eyebrow`, `h3.c26-card__title.heading-3`, `p.c26-card__body.body`, `a.c26-card__link.label`.

**Tokens.** `surface-raised` ground, `border` edge, `ink` title, `ink-muted` body, `link` action.

**The consumer provides** the grid; cards fill their column. Use a 24px (`space-6`) gutter.

**Do**
- Start the title with a verb for task cards ("Pay a water bill").
- Keep the body to one or two sentences.

**Don't**
- Add shadows; cards use border.
- Put more than one link in a card.
