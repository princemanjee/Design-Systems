# NavigationBar

A pill bar on the panel material. The brand is set in plain serif type (this system ships no logo); the current page sits on `primary-soft`.

## Markup

`<nav class="sl-nav" aria-label="Main"><span class="sl-nav-brand">Maison Vellum</span><div class="sl-nav-links"><a class="sl-nav-link" aria-current="page">Orders</a>…</div><button class="sl-btn sl-btn--primary">New order</button></nav>`.

## You provide

The product name, three to six links, which one is `aria-current="page"`, and at most one action at the right.

## Do not

- Put more than one primary button in the bar.
