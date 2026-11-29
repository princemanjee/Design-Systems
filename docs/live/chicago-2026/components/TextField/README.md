# TextField

A labeled text input with optional hint and error message, 44px tall.

**Markup.** `label.c26-field` > `span.c26-field__label`, optional `span.c26-field__hint`, `input.c26-field__input`, optional `span.c26-field__error`. Add `.c26-field--error` and `aria-invalid="true"` on error.

**Tokens.** `border-control` edge (6.2:1 Lakefront, 9.7:1 Night Skyline), `surface-raised` ground, `focus` ring, `danger-text` for the error border and message.

**The consumer provides** a plain-language label, a hint with a real example, and an error that says how to fix it.

**Don't**
- Use placeholder text as the label.
