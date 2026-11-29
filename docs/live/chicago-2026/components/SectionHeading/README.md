# SectionHeading

A page or section title set in Big Shoulders, uppercase, over a 3px `accent` rule, with an optional eyebrow.

**Markup.** `header.c26-heading` > optional `span.c26-heading__eyebrow.eyebrow` + `h1|h2.c26-heading__title` with `heading-1` or `heading-2`.

**The consumer provides** the heading level (one `h1` per page) and the eyebrow text, usually a department or category.

**Do**
- Keep the eyebrow to a few words; it renders in `accent-text`.
- Follow with a `body-lg` lead paragraph in `ink-muted`.

**Don't**
- Use the rule on `surface-subtle` with a red eyebrow in Lakefront: `accent-text` drops to 4.2:1 there.
- Stack two ruled headings without content between them.
