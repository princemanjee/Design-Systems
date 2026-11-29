# Tag

A small label for metadata and status, with an optional status dot.

**Markup.** `span.c26-tag`, optionally `--info`, `--success`, `--warning` or `--danger`, with `span.c26-tag__dot` first for status.

**The consumer provides** a short word or phrase. Status tags always carry a word, never color alone; success and danger are close in lightness, so the word is what tells them apart for color-blind readers.

**Do**
- Use neutral tags for wards, departments and categories.

**Don't**
- Make tags clickable; use a Button or link.
